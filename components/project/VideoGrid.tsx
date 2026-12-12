import { instagramEmbed, youTubeId, type Video } from "@/data/videos";
import VideoEmbed from "./VideoEmbed";

/**
 * A series on one page: the main video plus `moreVideos`.
 * Instagram reels sit side by side as tall players; anything else falls back to
 * stacked widescreen players.
 */
export default function VideoGrid({ v }: { v: Video }) {
  const urls = [v.url, ...(v.moreVideos ?? [])];
  const reels = urls.map((u) => instagramEmbed(u));

  if (reels.every(Boolean)) {
    const cols =
      urls.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : urls.length === 2 ? "md:grid-cols-2" : "";
    return (
      <div className={`grid grid-cols-1 ${cols} gap-6 justify-items-center`}>
        {reels.map((src, i) => (
          <div key={urls[i]} className="w-full max-w-[380px] h-[680px] bg-black border border-line">
            <iframe
              src={src!}
              title={`${v.title} — ${i + 1} of ${urls.length}`}
              loading={i < 3 ? "eager" : "lazy"}
              className="w-full h-full border-0"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {urls.map((u, i) => (
        <VideoEmbed key={u} v={{ ...v, url: u, thumbnail: i === 0 || !youTubeId(u) ? v.thumbnail : undefined }} />
      ))}
    </div>
  );
}
