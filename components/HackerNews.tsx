"use client";

import { usePolling } from "@/hooks/usePolling";
import { fetchHN, HNStory } from "@/lib/api";

export default function HackerNews() {
  const { data, loading } = usePolling<HNStory[]>(fetchHN, 10 * 60 * 1000);

  if (loading && !data) {
    return (
      <div className="animate-pulse space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-5 bg-neutral-800 rounded w-full" />
        ))}
      </div>
    );
  }

  if (!data) return null;

  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-3">
        Hacker News
      </h2>
      <ul className="space-y-3">
        {data.map((story, i) => (
          <li key={i}>
            <p className="text-sm text-neutral-300 leading-snug">
              {story.title}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">
              {story.score} pts &middot; {story.comments} comments &middot;{" "}
              {story.by}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
