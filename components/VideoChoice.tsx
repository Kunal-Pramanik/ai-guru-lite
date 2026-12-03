"use client";

import { useState } from "react";
import type { Lang, Topic } from "@/lib/content";
import { flowVideo } from "@/lib/videos";
import { VideoPlayer } from "./VideoPlayer";

// Labels for the two video options, in all 5 languages
const L: Record<Lang, { movie: string; animated: string }> = {
  hi: { movie: "वीडियो देखो", animated: "चित्र से समझो" },
  en: { movie: "Watch video", animated: "Picture explainer" },
  gu: { movie: "વિડિયો જુઓ", animated: "ચિત્રથી સમજો" },
  bn: { movie: "ভিডিও দেখো", animated: "ছবিতে বোঝো" },
  mr: { movie: "व्हिडिओ पाहा", animated: "चित्रातून समजा" },
};

/** Shows the ready-made video first (if this topic has one in this language), with the animated explainer as a second option. */
export function VideoChoice({ topic, lang }: { topic: Topic; lang: Lang }) {
  const src = flowVideo(topic.id, lang);
  const [mode, setMode] = useState<"movie" | "animated">("movie");

  // no ready-made video for this topic/language → the animated video, exactly as before
  if (!src) return <VideoPlayer key={lang} topic={topic} lang={lang} />;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2 rounded-full bg-white p-1.5 shadow">
        <button
          onClick={() => setMode("movie")}
          className={`min-h-[48px] rounded-full text-lg font-extrabold ${mode === "movie" ? "bg-berry text-white" : "text-ink/70"}`}
        >
          🎬 {L[lang].movie}
        </button>
        <button
          onClick={() => setMode("animated")}
          className={`min-h-[48px] rounded-full text-lg font-extrabold ${mode === "animated" ? "bg-grape text-white" : "text-ink/70"}`}
        >
          🎨 {L[lang].animated}
        </button>
      </div>

      {mode === "movie" ? (
        <div className="anim-in overflow-hidden rounded-[1.6rem] bg-ink shadow-2xl">
          {/* preload="metadata": the full video downloads only when the child presses play */}
          <video key={src} src={src} controls playsInline preload="metadata" className="block max-h-[75vh] w-full bg-black">
            Your browser cannot play this video.
          </video>
        </div>
      ) : (
        <VideoPlayer key={lang} topic={topic} lang={lang} />
      )}
    </div>
  );
}
