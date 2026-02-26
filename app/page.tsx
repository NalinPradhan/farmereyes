import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6">
        <Link href="/" className="text-2xl  font-semibold">
          FarmerEyes
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="secondary">Sign in</Button>
          </Link>
          <Link href="/register">
            <Button>Create account</Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-12">
        <section className="rounded-3xl bg-white p-8 ring-1 ring-zinc-200 md:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-700">
              AI-based climate pattern analysis
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
              Plan crops with climate intelligence.
            </h1>
            <p className="mt-4 text-lg text-zinc-600">
              Upload local climate datasets, visualize trends, and generate
              actionable recommendations using Hugging Face models.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard">
                <Button className="w-full sm:w-auto">Open dashboard</Button>
              </Link>
              <Link href="/dashboard/insights">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Explore model ideas
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardTitle>Upload</CardTitle>
            <CardDescription>
              Bring your own CSV: temperature, rainfall, humidity.
            </CardDescription>
          </Card>
          <Card>
            <CardTitle>Visualize</CardTitle>
            <CardDescription>
              Clean charts and quick stats to spot patterns fast.
            </CardDescription>
          </Card>
          <Card>
            <CardTitle>Recommend</CardTitle>
            <CardDescription>
              Generate actionable planning notes using an AI model.
            </CardDescription>
          </Card>
        </section>
      </main>
    </div>
  );
}
