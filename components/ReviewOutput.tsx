"use client";

import { ReviewResponse } from "@/lib/prompt";

interface ReviewOutputProps {
  review: ReviewResponse | null;
  error: string | null;
}

export default function ReviewOutput({ review, error }: ReviewOutputProps) {
  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  if (!review) {
    return (
      <div className="p-8 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
        <p>Your code review will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
          {review.language}
        </span>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Improvements</h3>
        <ol className="space-y-3">
          {review.improvements.map((improvement, index) => (
            <li
              key={index}
              className="flex gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg"
            >
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-sm font-medium text-amber-700 bg-amber-200 rounded-full">
                {index + 1}
              </span>
              <p className="text-gray-700">{improvement}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900">What You Did Well</h3>
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-gray-700">{review.positiveNote}</p>
        </div>
      </div>
    </div>
  );
}
