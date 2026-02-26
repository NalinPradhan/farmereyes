import { HfInference } from "@huggingface/inference";
import { NextResponse } from "next/server";
import { z } from "zod";

const RowSchema = z.record(
  z.string(),
  z.union([z.string(), z.number(), z.null(), z.undefined()]),
);

const AnalyzeRequestSchema = z.object({
  model: z.string().min(1).optional(),
  rows: z.array(RowSchema).min(1).max(500),
});

function buildPrompt(rows: Array<Record<string, unknown>>) {
  const sample = rows.slice(0, 30);

  return `You are an agronomy assistant. Given climate observations, produce practical planning guidance.

Return:
1) Key patterns you notice
2) Risks (drought/flood/heat/frost)
3) Recommended actions (irrigation timing, planting windows, crop suitability)
4) Data quality caveats

Climate rows (JSON, sample):\n${JSON.stringify(sample)}\n`;
}

// Models confirmed to work with chat completion API
const WORKING_MODELS = [
  "HuggingFaceH4/zephyr-7b-beta",
  "mistralai/Mistral-7B-Instruct-v0.1",
  "meta-llama/Llama-2-7b-chat-hf",
  "microsoft/Phi-3-mini-4k-instruct",
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { model, rows } = AnalyzeRequestSchema.parse(body);

    const token = process.env.HUGGINGFACE_API_TOKEN;
    const chosenModel =
      model ??
      process.env.HUGGINGFACE_DEFAULT_MODEL ??
      "HuggingFaceH4/zephyr-7b-beta";

    if (!token) {
      const fallback =
        "HUGGINGFACE_API_TOKEN is not set.\n\n" +
        "Suggested next steps:\n" +
        "- Add HUGGINGFACE_API_TOKEN to .env\n" +
        "- Or keep using this mock response while building the UI\n\n" +
        "Initial guidance (mock):\n" +
        "- Check for rainfall/temperature seasonality\n" +
        "- Identify extremes (heatwaves / low rainfall runs)\n" +
        "- Recommend conservative planting windows until model is enabled";

      return NextResponse.json({ ok: true, model: "mock", summary: fallback });
    }

    const prompt = buildPrompt(rows);
    const hf = new HfInference(token);

    try {
      // Use chatCompletion instead of textGeneration
      const result = await hf.chatCompletion({
        model: chosenModel,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 300,
        temperature: 0.7,
        top_p: 0.95,
      });

      const generatedText =
        result.choices[0]?.message?.content || "No response generated";

      return NextResponse.json({
        ok: true,
        model: chosenModel,
        summary: generatedText,
      });
    } catch (hfError) {
      const errorMessage =
        hfError instanceof Error ? hfError.message : "Unknown error";

      const suggestion = `Model "${chosenModel}" failed.\n\nWorking models to try:\n${WORKING_MODELS.map((m) => `- ${m}`).join("\n")}\n\nChange the model in the input field or update HUGGINGFACE_DEFAULT_MODEL in .env`;

      return NextResponse.json(
        {
          ok: false,
          error: `${errorMessage}\n\n${suggestion}`,
        },
        { status: 503 },
      );
    }
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Invalid request",
      },
      { status: 400 },
    );
  }
}
