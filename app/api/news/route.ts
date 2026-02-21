import { NextResponse } from "next/server";

interface NewsItem {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
}

function getMockNews(): NewsItem[] {
  return [
    { title: "Global markets reach new highs amid economic optimism", source: "Reuters", url: "#", publishedAt: new Date().toISOString() },
    { title: "Climate summit produces landmark agreement on emissions", source: "AP News", url: "#", publishedAt: new Date().toISOString() },
    { title: "Tech giants announce breakthrough in quantum computing", source: "BBC", url: "#", publishedAt: new Date().toISOString() },
    { title: "Space agency reveals plans for Mars habitat construction", source: "CNN", url: "#", publishedAt: new Date().toISOString() },
    { title: "New study shows promising results for universal vaccine", source: "NYT", url: "#", publishedAt: new Date().toISOString() },
  ];
}

export async function GET() {
  try {
    const res = await fetch(
      "https://news.google.com/rss/search?q=San+Francisco&hl=en-US&gl=US&ceid=US:en",
      { next: { revalidate: 600 } }
    );

    if (!res.ok) return NextResponse.json(getMockNews());

    const xml = await res.text();

    // Simple XML parsing without xml2js dependency
    const items: NewsItem[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;
    while ((match = itemRegex.exec(xml)) !== null && items.length < 5) {
      const itemXml = match[1];
      const rawTitle = itemXml.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "";
      const link = itemXml.match(/<link>([\s\S]*?)<\/link>/)?.[1] || "";
      const pubDate = itemXml.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || "";

      const parts = rawTitle.split(" - ");
      const source = parts.length > 1 ? parts.pop()!.trim() : "News";
      const title = parts.join(" - ");

      items.push({ title, source, url: link, publishedAt: pubDate });
    }

    return NextResponse.json(items.length > 0 ? items : getMockNews());
  } catch {
    return NextResponse.json(getMockNews());
  }
}
