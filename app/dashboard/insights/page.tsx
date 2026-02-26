"use client";

import { AppShell } from "@/components/app/AppShell";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function InsightsPage() {
  return (
    <AppShell title="Insights">
      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardTitle>Model selection</CardTitle>
          <CardDescription>
            For your AI model requirement, use these models confirmed to work on
            the free tier:
          </CardDescription>

          <ul className="mt-4 space-y-2 text-sm text-zinc-700">
            <li>
              <span className="font-medium">HuggingFaceH4/zephyr-7b-beta</span>{" "}
              — recommended default, good instruct behavior.
            </li>
            <li>
              <span className="font-medium">
                mistralai/Mistral-7B-Instruct-v0.1
              </span>
              — stronger reasoning, may be slower.
            </li>
            <li>
              <span className="font-medium">meta-llama/Llama-2-7b-chat-hf</span>
              — alternative option if others fail.
            </li>
          </ul>

          <p className="mt-4 text-sm text-zinc-600">
            Note: Some models like google/flan-t5-base are no longer available
            on the free Inference API. Use the models listed above which are
            confirmed to work.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
