import { NextRequest, NextResponse } from "next/server";

type AnalyzeLang = "uz" | "ru" | "en";

type AnalyzeRequestBody = {
  videoUrl?: unknown;
  manualTranscript?: unknown;
  lang?: unknown;
  moduleTitle?: unknown;
};

type GeneratedQuiz = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

type AnalyzeResponsePayload = {
  videoId: string | null;
  transcriptSource: "youtube-captions" | "manual" | "none";
  summary: string;
  keyPoints: string[];
  quizzes: GeneratedQuiz[];
  note?: string;
};

const MAX_TRANSCRIPT_CHARS = 12_000;

function normalizeLang(val: unknown): AnalyzeLang {
  if (val === "ru" || val === "en" || val === "uz") return val;
  return "uz";
}

function extractYouTubeId(urlStr: string): string | null {
  try {
    const parsed = new URL(urlStr.trim());
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace(/^\/+/, "").split("/")[0];
      return id || null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        const id = parsed.pathname.replace("/embed/", "").split("/")[0];
        return id || null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.replace("/shorts/", "").split("/")[0];
        return id || null;
      }
      const v = parsed.searchParams.get("v")?.trim();
      return v || null;
    }
    return null;
  } catch {
    return null;
  }
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTranscriptXml(xmlText: string): string {
  const matches = [...xmlText.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)];
  const lines = matches
    .map((m) => decodeHtmlEntities(m[1] || ""))
    .filter(Boolean);
  return lines.join(" ").slice(0, MAX_TRANSCRIPT_CHARS);
}

async function fetchYouTubeTranscript(videoId: string): Promise<string | null> {
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const htmlRes = await fetch(watchUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9,ru;q=0.8,uz;q=0.7",
      },
    });
    if (!htmlRes.ok) return null;
    const html = await htmlRes.text();

    const captionMatch = html.match(/"captionTracks":\s*(\[[\s\S]*?\])/);
    if (!captionMatch?.[1]) return null;

    const rawTracks = JSON.parse(captionMatch[1]) as Array<{
      baseUrl?: string;
      languageCode?: string;
    }>;

    const chosenTrack =
      rawTracks.find((tr) => tr.languageCode?.startsWith("en")) ||
      rawTracks.find((tr) => tr.languageCode?.startsWith("ru")) ||
      rawTracks[0];

    if (!chosenTrack?.baseUrl) return null;

    const captionUrl = chosenTrack.baseUrl.replace(/\\u0026/g, "&");
    const capRes = await fetch(captionUrl, { signal: controller.signal });
    if (!capRes.ok) return null;

    const xml = await capRes.text();
    const transcript = parseTranscriptXml(xml);
    return transcript.length >= 30 ? transcript : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function buildFallbackAnalysis(
  lang: AnalyzeLang,
  moduleTitle: string,
  transcript: string | null,
  videoId: string | null
): AnalyzeResponsePayload {
  if (transcript) {
    const snippet = transcript.slice(0, 320);
    if (lang === "ru") {
      return {
        videoId,
        transcriptSource: videoId ? "youtube-captions" : "manual",
        summary: `Краткий конспект по материалу «${moduleTitle}»: ключевые идеи из текста — ${snippet}...`,
        keyPoints: [
          "Выделите главную мысль урока и определите, как применить её на практике.",
          "Проверьте спорные утверждения и факты по надёжному источнику.",
          "Сформулируйте чёткий запрос с контекстом, ограничениями и форматом ответа.",
        ],
        quizzes: [
          {
            question: "Какой шаг помогает получить более точный результат при работе с ИИ?",
            options: [
              "Указать задачу, контекст, ограничения и формат ответа",
              "Написать максимально короткое слово без пояснений",
              "Пропустить проверку фактов",
            ],
            correctIndex: 0,
            explanation:
              "Чёткий контекст, ограничения и формат заметно снижают двусмысленность запроса.",
          },
          {
            question: "Что стоит сделать с конкретными фактами и цифрами из ответа ИИ?",
            options: [
              "Принимать без проверки в любом случае",
              "Сверить с надёжным источником",
              "Передавать в закрытые системы без проверки",
            ],
            correctIndex: 1,
            explanation:
              "Любые фактические утверждения важно проверять по надёжному источнику.",
          },
        ],
        note: "AI-генератор не подключён или временно недоступен — показан структурированный базовый разбор.",
      };
    }

    if (lang === "en") {
      return {
        videoId,
        transcriptSource: videoId ? "youtube-captions" : "manual",
        summary: `Concise notes for «${moduleTitle}»: core ideas from the transcript — ${snippet}...`,
        keyPoints: [
          "Identify the central takeaway of the lesson and how to test it in practice.",
          "Verify factual claims and numbers against a reliable source.",
          "Write a structured prompt with clear context, constraints, and output format.",
        ],
        quizzes: [
          {
            question: "Which practice improves prompt clarity and response quality?",
            options: [
              "Providing clear task, context, constraints, and output format",
              "Using a single vague word with no context",
              "Skipping verification completely",
            ],
            correctIndex: 0,
            explanation:
              "Clear context, constraints, and output format help align the response with your goal.",
          },
          {
            question: "How should factual claims in an AI answer be handled?",
            options: [
              "Trust every number blindly",
              "Verify against a reliable source",
              "Paste confidential data into public prompts",
            ],
            correctIndex: 1,
            explanation:
              "Factual details should always be checked against trustworthy sources.",
          },
        ],
        note: "Live AI analysis is not configured or temporarily unavailable — showing a structured baseline summary.",
      };
    }

    return {
      videoId,
      transcriptSource: videoId ? "youtube-captions" : "manual",
      summary: `«${moduleTitle}» bo‘yicha qisqa konspekt: matndagi asosiy mazmun — ${snippet}...`,
      keyPoints: [
        "Darsdagi asosiy g‘oyani ajratib, uni kichik amaliy vazifada sinab ko‘ring.",
        "Javobdagi aniq raqam va faktlarni ishonchli manbadan tekshiring.",
        "So‘rovda vazifa, kontekst, cheklov va kerakli javob formatini aniq ko‘rsating.",
      ],
      quizzes: [
        {
          question: "AI’dan aniqroq javob olishga qaysi yondashuv ko‘proq yordam beradi?",
          options: [
            "Vazifa, kontekst, cheklov va javob formatini aniq yozish",
            "Faqat bitta noaniq so‘z yozib tashlash",
            "Faktlarni umuman tekshirmaslik",
          ],
          correctIndex: 0,
          explanation:
            "Kontekst, cheklov va format javobning aniq va amaliy bo‘lishini ta’minlaydi.",
        },
        {
          question: "AI javobidagi fakt yoki raqam chiqqanda nima qilish kerak?",
          options: [
            "Har doim tekshirmasdan qabul qilish",
            "Ishonchli manbadan qayta tekshirish",
            "Maxfiy ma’lumot bilan birga yuborish",
          ],
          correctIndex: 1,
          explanation:
            "Faktik ma’lumotlarni ishonchli manba bilan solishtirib tekshirish eng xavfsiz odatdir.",
        },
      ],
      note: "Jonli AI tahlil kaliti ulanmagan yoki vaqtincha javob bermadi — tayanch konspekt va test ko‘rsatildi.",
    };
  }

  if (lang === "ru") {
    return {
      videoId,
      transcriptSource: "none",
      summary: `Для этого видео не удалось автоматически получить субтитры. Вы можете вставить текст/транскрипт урока вручную ниже и нажать анализ.`,
      keyPoints: [
        "У некоторых видео субтитры отключены или закрыты.",
        "Вставьте текст или заметки урока в поле ниже для генерации конспекта и теста.",
      ],
      quizzes: [],
      note: "Субтитры не найдены.",
    };
  }

  if (lang === "en") {
    return {
      videoId,
      transcriptSource: "none",
      summary: `Automatic captions were not found for this video. Paste the lesson transcript or notes below and run analysis again.`,
      keyPoints: [
        "Some videos do not have public captions available.",
        "Paste the transcript or lesson notes below to generate a summary and quiz.",
      ],
      quizzes: [],
      note: "No captions found.",
    };
  }

  return {
    videoId,
    transcriptSource: "none",
    summary: `Ushbu video uchun avtomatik subtitr/transkript topilmadi. Pastdagi maydonga dars matni yoki transkriptini joylashtirib, qayta tahlil qiling.`,
    keyPoints: [
      "Ba’zi videolarda ochiq subtitr mavjud bo‘lmasligi mumkin.",
      "Konspekt va test chiqarish uchun video matni yoki qisqa yozuvini pastga kiriting.",
    ],
    quizzes: [],
    note: "Subtitr topilmadi.",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AnalyzeRequestBody;
    const lang = normalizeLang(body.lang);
    const moduleTitle =
      typeof body.moduleTitle === "string" && body.moduleTitle.trim()
        ? body.moduleTitle.trim()
        : "Video dars";
    const videoUrl =
      typeof body.videoUrl === "string" ? body.videoUrl.trim() : "";
    const manualTranscript =
      typeof body.manualTranscript === "string"
        ? body.manualTranscript.trim().slice(0, MAX_TRANSCRIPT_CHARS)
        : "";

    const videoId = videoUrl ? extractYouTubeId(videoUrl) : null;
    let transcript: string | null = manualTranscript || null;
    let source: "youtube-captions" | "manual" | "none" = manualTranscript
      ? "manual"
      : "none";

    if (!transcript && videoId) {
      const fetched = await fetchYouTubeTranscript(videoId);
      if (fetched) {
        transcript = fetched;
        source = "youtube-captions";
      }
    }

    if (!transcript) {
      return NextResponse.json(
        buildFallbackAnalysis(lang, moduleTitle, null, videoId)
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      const fallback = buildFallbackAnalysis(lang, moduleTitle, transcript, videoId);
      return NextResponse.json({ ...fallback, transcriptSource: source });
    }

    const model = process.env.GEMINI_TUTOR_MODEL?.trim() || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const langLabel =
      lang === "ru" ? "Russian" : lang === "en" ? "English" : "Uzbek";

    const prompt = [
      `Analyze the following lesson transcript for module "${moduleTitle}".`,
      `Write ALL output strictly in ${langLabel}.`,
      `Return ONLY valid JSON matching this exact shape:`,
      `{"summary":"string (3-5 sentences)","keyPoints":["string","string","string"],"quizzes":[{"question":"string","options":["string","string","string"],"correctIndex":0,"explanation":"string"}]}`,
      `Include 2 to 3 multiple-choice quiz questions based strictly on the transcript.`,
      `Transcript:\n${transcript}`,
    ].join("\n\n");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 18_000);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 900,
          },
        }),
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        const fallback = buildFallbackAnalysis(lang, moduleTitle, transcript, videoId);
        return NextResponse.json({ ...fallback, transcriptSource: source });
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawText =
        data.candidates?.[0]?.content?.parts
          ?.map((p) => p.text || "")
          .join("")
          .trim() || "";

      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        const fallback = buildFallbackAnalysis(lang, moduleTitle, transcript, videoId);
        return NextResponse.json({ ...fallback, transcriptSource: source });
      }

      const parsed = JSON.parse(jsonMatch[0]) as Partial<AnalyzeResponsePayload>;
      const validQuizzes: GeneratedQuiz[] = Array.isArray(parsed.quizzes)
        ? parsed.quizzes
            .filter(
              (q): q is GeneratedQuiz =>
                Boolean(q) &&
                typeof q.question === "string" &&
                Array.isArray(q.options) &&
                q.options.length >= 2 &&
                typeof q.correctIndex === "number" &&
                q.correctIndex >= 0 &&
                q.correctIndex < q.options.length &&
                typeof q.explanation === "string"
            )
            .slice(0, 3)
        : [];

      const validKeyPoints = Array.isArray(parsed.keyPoints)
        ? parsed.keyPoints
            .filter((k): k is string => typeof k === "string" && k.trim().length > 0)
            .slice(0, 5)
        : [];

      if (typeof parsed.summary !== "string" || !parsed.summary.trim()) {
        const fallback = buildFallbackAnalysis(lang, moduleTitle, transcript, videoId);
        return NextResponse.json({ ...fallback, transcriptSource: source });
      }

      return NextResponse.json({
        videoId,
        transcriptSource: source,
        summary: parsed.summary.trim(),
        keyPoints: validKeyPoints,
        quizzes: validQuizzes,
      } satisfies AnalyzeResponsePayload);
    } catch {
      clearTimeout(timeoutId);
      const fallback = buildFallbackAnalysis(lang, moduleTitle, transcript, videoId);
      return NextResponse.json({ ...fallback, transcriptSource: source });
    }
  } catch {
    return NextResponse.json(
      { error: "Tahlil so‘rovini qayta ishlashda xatolik yuz berdi." },
      { status: 400 }
    );
  }
}