import { instagramEmbed, youTubeId, type Video } from "@/data/videos";
import VideoEmbed from "./VideoEmbed";

/**
 * A series on one page: the main video plus `moreVideos`.
 * All Instagram reels: tall players side by side.
 * Otherwise: the main film full width, the rest in a row of smaller players with captions.
 */
export default function VideoGrid({ v }: { v: Video }) {
  const items = [{ url: v.url, label: undefined as string | undefined }, ...(v.moreVideos ?? [])];
  const reels = items.map((m) => instagramEmbed(m.url));

  if (reels.every(Boolean)) {
    const cols = items.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : items.length === 2 ? "md:grid-cols-2" : "";
    return (
      <div className={`grid grid-cols-1 ${cols} gap-6 justify-items-center`}>
        {reels.map((src, i) => (
          <figure key={items[i].url} className="w-full max-w-[380px] flex flex-col gap-3">
            <div className="h-[680px] bg-black border border-line">
              <iframe
                src={src!}
                title={items[i].label || `${v.title} — ${i + 1} of ${items.length}`}
                loading={i < 3 ? "eager" : "lazy"}
                className="w-full h-full border-0"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            {items[i].label && <figcaption className="font-mono text-xs tracking-[0.1em] uppercase text-cream-3">{items[i].label}</figcaption>}
          </figure>
        ))}
      </div>
    );
  }

  const [first, ...rest] = items;
  const asVideo = (url: string, i: number): Video => ({ ...v, url, thumbnail: i === 0 || !youTubeId(url) ? v.thumbnail : undefined, trimBorder: i === 0 ? v.trimBorder : false });
  const cols = rest.length >= 3 ? "md:grid-cols-3" : rest.length === 2 ? "md:grid-cols-2" : "";
  return (
    <div className="flex flex-col gap-8">
      <VideoEmbed v={asVideo(first.url, 0)} />
      {rest.length > 0 && (
        <div className={`grid grid-cols-1 ${cols} gap-6`}>
          {rest.map((m, i) => (
            <figure key={m.url} className="flex flex-col gap-3">
              <VideoEmbed v={asVideo(m.url, i + 1)} />
              {m.label && <figcaption className="font-mono text-xs tracking-[0.1em] uppercase text-cream-3">{m.label}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
