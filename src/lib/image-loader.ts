// Static hosting has no image server, so images are served as they are.
// The base path is added here because next/image does not add it to src.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const path = src.startsWith("/") ? `${base}${src}` : src;
  return `${path}?w=${width}`;
}
