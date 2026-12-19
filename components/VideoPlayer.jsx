"use client";

import { embedSrc, videoKind } from "@/lib/video";

export default function VideoPlayer({
  src,
  poster,
  title = "Studio film",
  mode = "player",
  className = "",
  autoPlay = false,
}) {
  const kind = videoKind(src);
  if (kind === "none") return null;

  if (kind === "embed") {
    return (
      <iframe
        src={embedSrc(src)}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className={className || "size-full"}
      />
    );
  }

  const ambient = mode === "ambient";
  return (
    <video
      src={src}
      poster={poster || undefined}
      title={title}
      className={className || "size-full object-cover"}
      muted={ambient}
      loop={ambient}
      playsInline
      autoPlay={ambient || autoPlay}
      controls={!ambient}
      preload="metadata"
    >
      Your browser does not support the video tag.
    </video>
  );
}
