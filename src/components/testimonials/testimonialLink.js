// Keep the original videoUrl field so existing testimonials need no migration.
export function testimonialLink(value) {
  if (typeof value !== 'string') return null;
  const href = value.trim();
  if (!/^https?:\/\/[^/]/i.test(href) || /[\s\\\u0000-\u001f\u007f]/.test(href)) return null;
  try {
    const url = new URL(href);
    if (!url.hostname || url.username || url.password) return null;
    const host = url.hostname.replace(/^www\./, '');
    const youtube = /(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/.test(host);
    const instagram = /(^|\.)instagram\.com$/.test(host);
    const facebook = /(^|\.)(facebook\.com|fb\.watch)$/.test(host);
    const platform = youtube ? 'YouTube' : instagram ? 'Instagram' : facebook ? 'Facebook' : host;
    return { href: url.href, platform, video: youtube || ((instagram || facebook) && /^\/(reels?|videos?)\//i.test(url.pathname)) };
  } catch {
    return null;
  }
}
