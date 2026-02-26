"use client";

import React from "react";
import { AppShell } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { parseCsv, summarizeNumeric, type DataRow } from "@/lib/data/dataset";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type AnalysisResponse = {
  ok: boolean;
  model?: string;
  summary?: string;
  error?: string;
};

export default function DashboardPage() {
  const [rows, setRows] = React.useState<DataRow[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [model, setModel] = React.useState(
    process.env.NEXT_PUBLIC_HUGGINGFACE_DEFAULT_MODEL ??
      "HuggingFaceH4/zephyr-7b-beta",
  );

  const [analysis, setAnalysis] = React.useState<AnalysisResponse | null>(null);
  const [analyzing, setAnalyzing] = React.useState(false);

  const tempSummary = React.useMemo(
    () => summarizeNumeric(rows?.map((r) => r.temperature) ?? []),
    [rows],
  );
  const rainSummary = React.useMemo(
    () => summarizeNumeric(rows?.map((r) => r.rainfall) ?? []),
    [rows],
  );

  const chartData = React.useMemo(() => {
    if (!rows) return [];
    return rows.slice(0, 500).map((r, idx) => ({
      name: r.date ?? String(idx + 1),
      temperature: r.temperature,
      rainfall: r.rainfall,
    }));
  }, [rows]);

  async function handleFile(file: File) {
    setError(null);
    setAnalysis(null);

    try {
      const text = await file.text();
      const parsed = parseCsv(text);
      if (!parsed.length) throw new Error("No rows found in CSV.");
      setRows(parsed);
    } catch (e) {
      setRows(null);
      setError(e instanceof Error ? e.message : "Failed to parse CSV");
    }
  }

  async function runAnalysis() {
    if (!rows?.length) return;

    setAnalyzing(true);
    setAnalysis(null);

    try {
      const payload = {
        model,
        rows: rows.slice(0, 200),
      };

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = (await res.json()) as AnalysisResponse;
      setAnalysis(json);
    } catch (e) {
      setAnalysis({
        ok: false,
        error: e instanceof Error ? e.message : "Analysis failed",
      });
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <AppShell title="Dashboard">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardTitle>Upload dataset</CardTitle>
          <CardDescription>
            Upload a CSV with columns like{" "}
            <span className="font-medium">date</span>,{" "}
            <span className="font-medium">temperature</span>,{" "}
            <span className="font-medium">rainfall</span>,{" "}
            <span className="font-medium">humidity</span>.
          </CardDescription>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Input
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleFile(file);
              }}
            />
            <Button
              type="button"
              variant="secondary"
              disabled={!rows?.length || analyzing}
              onClick={() => void runAnalysis()}
              className="sm:w-48"
            >
              {analyzing ? (
                <>
                  <Spinner />
                  Analyzing…
                </>
              ) : (
                "Generate insights"
              )}
            </Button>
          </div>

          <div className="mt-3">
            <label className="mb-1 block text-xs font-medium text-zinc-700">
              Hugging Face model
            </label>
            <Input
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="HuggingFaceH4/zephyr-7b-beta"
            />
            <p className="mt-1 text-xs text-zinc-500">
              Try: HuggingFaceH4/zephyr-7b-beta,
              mistralai/Mistral-7B-Instruct-v0.1
            </p>
          </div>

          {error ? (
            <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
              {error}
            </p>
          ) : null}
        </Card>

        <Card>
          <CardTitle>Quick stats</CardTitle>
          <CardDescription>Computed from your uploaded rows.</CardDescription>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Stat label="Rows" value={rows?.length ?? 0} />
            <Stat
              label="Temp avg"
              value={tempSummary ? tempSummary.mean.toFixed(2) : "—"}
            />
            <Stat
              label="Rain avg"
              value={rainSummary ? rainSummary.mean.toFixed(2) : "—"}
            />
            <Stat
              label="Temp range"
              value={
                tempSummary
                  ? `${tempSummary.min.toFixed(1)}–${tempSummary.max.toFixed(1)}`
                  : "—"
              }
            />
          </div>
        </Card>

        <Card className="lg:col-span-3">
          <CardTitle>Trends</CardTitle>
          <CardDescription>
            Temperature and rainfall over time (first 500 rows).
          </CardDescription>

          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#111827"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="rainfall"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-3">
          <CardTitle>AI insights</CardTitle>
          <CardDescription>
            Uses a Hugging Face model to generate recommendations based on your
            dataset.
          </CardDescription>

          <div className="mt-4">
            {analysis ? (
              analysis.ok ? (
                <div className="space-y-2">
                  <p className="text-xs text-zinc-500">
                    Model: <span className="font-medium">{analysis.model}</span>
                  </p>
                  <pre className="whitespace-pre-wrap rounded-xl bg-zinc-50 p-4 text-sm text-zinc-800 ring-1 ring-zinc-200">
                    {analysis.summary}
                  </pre>
                </div>
              ) : (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
                  {analysis.error ?? "Analysis failed"}
                </p>
              )
            ) : (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Upload a CSV and click “Generate insights”.
              </p>
            )}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-zinc-50 px-3 py-3 ring-1 ring-zinc-200">
      <p className="text-xs font-medium text-zinc-600">{label}</p>
      <p className="mt-1 text-lg font-semibold tracking-tight">{value}</p>
    </div>
  );
}
