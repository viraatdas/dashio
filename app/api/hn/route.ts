import { NextResponse } from "next/server";

interface HNStory {
  title: string;
  url: string;
  score: number;
  comments: number;
  by: string;
}

function getMockHN(): HNStory[] {
  return [
    { title: "Show HN: A new approach to distributed systems", url: "#", score: 342, comments: 128, by: "pg" },
    { title: "Why we switched from Kubernetes to bare metal", url: "#", score: 287, comments: 95, by: "tptacek" },
    { title: "The hidden costs of microservices architecture", url: "#", score: 256, comments: 143, by: "dang" },
    { title: "SQLite as a production database in 2026", url: "#", score: 198, comments: 67, by: "simonw" },
    { title: "Reverse engineering the new Apple M5 chip", url: "#", score: 175, comments: 82, by: "marcan42" },
  ];
}

export async function GET() {
  try {
    const topRes = await fetch(
      "https://hacker-news.firebaseio.com/v0/topstories.json",
      { next: { revalidate: 300 } }
    );
    if (!topRes.ok) return NextResponse.json(getMockHN());

    const ids = (await topRes.json()) as number[];
    const top5 = ids.slice(0, 5);

    const stories = await Promise.all(
      top5.map(async (id) => {
        const res = await fetch(
          `https://hacker-news.firebaseio.com/v0/item/${id}.json`
        );
        return (await res.json()) as Record<string, unknown>;
      })
    );

    const data: HNStory[] = stories.map((s) => ({
      title: (s.title as string) || "",
      url: (s.url as string) || `https://news.ycombinator.com/item?id=${s.id}`,
      score: (s.score as number) || 0,
      comments: (s.descendants as number) || 0,
      by: (s.by as string) || "",
    }));

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(getMockHN());
  }
}
