import { NextRequest, NextResponse } from "next/server";

type TutorLang = "uz" | "ru" | "en";

type TutorRequestBody = {
  message?: unknown;
  lang?: unknown;
  moduleTitle?: unknown;
  moduleObjective?: unknown;
};

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 12;
const MAX_MESSAGE_LENGTH = 800;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  return realIp || "local-client";
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const current = rateLimitStore.get(clientKey);

  if (!current || now > current.resetAt) {
    rateLimitStore.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  current.count += 1;
  return false;
}

function normalizeLang(val: unknown): TutorLang {
  if (val === "ru" || val === "en" || val === "uz") return val;
  return "uz";
}

function buildFallbackReply(
  lang: TutorLang,
  question: string,
  moduleTitle: string,
  hasApiKey: boolean
): string {
  if (lang === "ru") {
    const prefix = hasApiKey
      ? "Сервис ИИ-тьютора временно недоступен, но вот краткий разбор по вашей теме:"
      : "Ключ `GEMINI_API_KEY` ещё не настроен в `.env.local` (работает локальный режим подсказок):";
    return `${prefix}\n• Модуль: ${moduleTitle}\n• Ваш вопрос: «${question}»\n• Как двигаться дальше: сформулируйте конкретную задачу, укажите контекст и ограничения, а затем проверьте важные факты по надёжному источнику.`;
  }

  if (lang === "en") {
    const prefix = hasApiKey
      ? "The AI Tutor service is temporarily unavailable, but here is a structured guide for your question:"
      : "`GEMINI_API_KEY` is not configured in `.env.local` yet (running in local guidance mode):";
    return `${prefix}\n• Module: ${moduleTitle}\n• Your question: «${question}»\n• Next step: state a clear task, add context and constraints, and verify key factual claims against a reliable source.`;
  }

  const prefix = hasApiKey
    ? "AI Tutor xizmati vaqtincha javob bera olmadi, lekin mavzu bo‘yicha qisqa yo‘riqnoma:"
    : "`.env.local` faylida `GEMINI_API_KEY` hali kiritilmagan (vaqtinchalik yo‘riqnoma rejimi ishlamoqda):";

  return `${prefix}\n• Modul: ${moduleTitle}\n• Savolingiz: «${question}»\n• Keyingi qadam: vazifani aniq yozing, kontekst va cheklovlarni ko‘rsating, javobdagi faktlarni esa ishonchli manbadan tekshiring.`;
}

function buildSystemInstruction(
  lang: TutorLang,
  moduleTitle: string,
  moduleObjective: string
): string {
  const langName =
    lang === "ru" ? "Russian" : lang === "en" ? "English" : "Uzbek";

  return [
    `You are AI Tutor for the AI Academy learning platform. Respond strictly in ${langName}.`,
    "Keep answers clear, structured, practical, and tailored for beginners.",
    "Never ask for or encourage sharing passwords, IDs, card numbers, or confidential data.",
    "Remind learners to verify factual claims when needed.",
    moduleTitle ? `Current module: ${moduleTitle}` : "",
    moduleObjective ? `Module objective: ${moduleObjective}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const clientKey = getClientKey(req);
    if (isRateLimited(clientKey)) {
      return NextResponse.json(
        {
          error:
            "So‘rovlar limiti vaqtincha oshdi. Bir daqiqadan so‘ng qayta urinib ko‘ring.",
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as TutorRequestBody;
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Savol matni bo‘sh bo‘lmasligi kerak." },
        { status: 400 }
      );
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          error: `Savol uzunligi ${MAX_MESSAGE_LENGTH} belgidan oshmasligi kerak.`,
        },
        { status: 400 }
      );
    }

    const lang = normalizeLang(body.lang);
    const moduleTitle =
      typeof body.moduleTitle === "string" && body.moduleTitle.trim()
        ? body.moduleTitle.trim()
        : "AI Asoslari";
    const moduleObjective =
      typeof body.moduleObjective === "string" ? body.moduleObjective.trim() : "";

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json({
        reply: buildFallbackReply(lang, message, moduleTitle, false),
        mode: "fallback",
      });
    }

    const model = process.env.GEMINI_TUTOR_MODEL?.trim() || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: buildSystemInstruction(
                  lang,
                  moduleTitle,
                  moduleObjective
                ),
              },
            ],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 500,
          },
        }),
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        return NextResponse.json({
          reply: buildFallbackReply(lang, message, moduleTitle, true),
          mode: "fallback",
        });
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const replyText =
        data.candidates?.[0]?.content?.parts
          ?.map((part) => part.text || "")
          .join("")
          .trim() || "";

      if (!replyText) {
        return NextResponse.json({
          reply: buildFallbackReply(lang, message, moduleTitle, true),
          mode: "fallback",
        });
      }

      return NextResponse.json({
        reply: replyText,
        mode: "live",
      });
    } catch {
      clearTimeout(timeoutId);
      return NextResponse.json({
        reply: buildFallbackReply(lang, message, moduleTitle, true),
        mode: "fallback",
      });
    }
  } catch {
    return NextResponse.json(
      { error: "So‘rovni o‘qishda xatolik yuz berdi." },
      { status: 400 }
    );
  }
}