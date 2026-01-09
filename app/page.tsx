"use client";

import { useState } from "react";
import CodeInput from "@/components/CodeInput";
import ReviewOutput from "@/components/ReviewOutput";
import { ReviewResponse } from "@/lib/prompt";

export default function Home() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState<ReviewResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!code.trim()) return;

    setIsLoading(true);
    setError(null);
    setReview(null);

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get review");
      }

      setReview(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Code Review Assistant
          </h1>
          <p className="text-gray-600">
            Paste your code and get 3 improvements + 1 positive note
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <CodeInput
              code={code}
              setCode={setCode}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <ReviewOutput review={review} error={error} />
          </section>
        </div>
      </div>
    </main>
  );
}
