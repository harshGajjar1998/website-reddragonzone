/** Community wall (CMS "Community wall" settings + "Social posts"), Figma "Social wall / Community gallery". */

export type SocialPlatform = "Instagram" | "TikTok" | "YouTube";

export type SocialPost = {
  cmsId: number;
  platform: SocialPlatform;
  /** The post on its platform (opens in a new tab) */
  url: string;
  title: string;
  caption: string;
  /** Upright 9:16 cover, self-hosted */
  thumbnail: { src: string; width: number; height: number; alt: string };
  /** Optional self-hosted MP4: plays on the site itself */
  video?: string;
};

/**
 * The platform's own player for a post link, or null when the link isn't one we can embed.
 * YouTube uses its privacy-enhanced domain (no cookies until play).
 */
export function embedUrl(post: Pick<SocialPost, "platform" | "url">): string | null {
  const u = post.url;
  if (post.platform === "YouTube") {
    const id = u.match(/(?:shorts\/|embed\/|youtu\.be\/|[?&]v=)([\w-]{11})/)?.[1];
    return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1` : null;
  }
  if (post.platform === "TikTok") {
    const id = u.match(/video\/(\d+)/)?.[1];
    return id ? `https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0&music_info=0&description=0` : null;
  }
  const code = u.match(/instagram\.com\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/);
  return code ? `https://www.instagram.com/${code[1] === "reels" ? "reel" : code[1]}/${code[2]}/embed/` : null;
}

export type SocialHeading = { eyebrow: string; title: string; intro: string };

export type SocialWall = SocialHeading & {
  profiles: { platform: SocialPlatform; url: string }[];
  posts: SocialPost[];
  showOnGaming: boolean;
  showOnOffice: boolean;
};
