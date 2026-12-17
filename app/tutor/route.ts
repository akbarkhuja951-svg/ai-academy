import { NextRequest, NextResponse } from "next/server";

type TutorLang = "uz" | "ru" | "en";

type TutorRequestBody = {
  message?: unknown;
  lang?: unknown;
  moduleTitle?: unknown;
  moduleObjective?: unknown;
};

function normalizeLang(val: unknown): TutorLang {
  if (val === "ru" || val === "en" || val === "uz") return val;
  return "uz";
}

function buildLocalFallbackReply(
  lang: TutorLang,
  message: string,
  moduleTitle: string
): string {
  if (lang === "ru") {
    return [
      `По теме модуля «${moduleTitle}» разберём ваш вопрос: «${message}».`,
      "1. Разбейте задачу на чёткую цель, контекст и формат нужного ответа.",
      "2. Проверьте конкретные факты и цифры по надёжному источнику.",
      "3. Напишите, какой именно пример или шаг урока остался непонятным — разберём подробнее.",
    ].join("\n");
  }

  if (lang === "en") {
    return [
      `For module «${moduleTitle}», let’s break down your question: «${message}».`,
      "1. Define a clear goal, context, and expected output format.",
      "2. Verify specific numbers and factual claims against a reliable source.",
      "3. Share which exact part of the lesson or example is unclear so we can focus there.",
    ].join("\n");
  }

  return [
    `«${moduleTitle}» moduli bo‘yicha savolingizni («${message}») sodda qilib ko‘rib chiqamiz:`,
    "1. Avval aniq maqsad, kontekst va kerakli javob formatini ajratib oling.",
    "2. Javobdagi aniq raqam yoki faktlarni ishonchli manbadan tekshiring.",
    "3. Aynan qaysi qism yoki misol tushunarsiz bo‘lganini yozsangiz, o‘sha joyni alohida tahlil qilib beraman.",
  ].join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TutorRequestBody;
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const lang = normalizeLang(body.lang);
    const moduleTitle =
      typeof body.moduleTitle === "string" && body.moduleTitle.trim()
        ? body.moduleTitle.trim()
        : "AI Academy";
    const moduleObjective =
      typeof body.moduleObjective === "string" ? body.moduleObjective.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Savol matni bo‘sh bo‘lmasligi kerak." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json({
        reply: buildLocalFallbackReply(lang, message, moduleTitle),
      });
    }

    const model = process.env.GEMINI_TUTOR_MODEL?.trim() || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const langInstruction =
      lang === "ru"
        ? "Reply in Russian."
        : lang === "en"
        ? "Reply in English."
        : "Reply in natural, clear Uzbek.";

    const systemPrompt = [
      "You are a concise, practical AI Tutor inside AI Academy.",
      langInstruction,
      `Current module: ${moduleTitle}.`,
      moduleObjective ? `Module objective: ${moduleObjective}.` : "",
      "Give clear, structured, actionable explanations without fluff.",
    ]
      .filter(Boolean)
      .join(" ");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15_000);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 600,
          },
        }),
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        return NextResponse.json({
          reply: buildLocalFallbackReply(lang, message, moduleTitle),
        });
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          content?: {
            parts?: Array<{ text?: string }>;
          };
        }>;
      };

      const replyText =
        data.candidates?.[0]?.content?.parts
          ?.map((part) => part.text || "")
          .join("")
          .trim() || "";

      return NextResponse.json({
        reply: replyText || buildLocalFallbackReply(lang, message, moduleTitle),
      });
    } catch {
      clearTimeout(timeoutId);
      return NextResponse.json({
        reply: buildLocalFallbackReply(lang, message, moduleTitle),
      });
    }
  } catch {
    return NextResponse.json(
      { error: "So‘rov formatida xatolik yuz berdi." },
      { status: 400 }
    );
  }
}