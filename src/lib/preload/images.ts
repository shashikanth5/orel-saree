const cache = new Set<string>();

function optimizedSrc(src: string, width = 640) {
  if (src.startsWith("/_next/image") || src.startsWith("http")) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=70`;
}

export function preloadImage(src: string, width = 640) {
  const href = optimizedSrc(src, width);
  if (cache.has(href) || typeof window === "undefined") return Promise.resolve();
  cache.add(href);

  return new Promise<void>((resolve) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = href;
  });
}

export function preloadImages(sources: string[], width = 640) {
  return Promise.all(sources.map((src) => preloadImage(src, width)));
}

export function idlePreload(sources: string[], width = 640) {
  if (typeof window === "undefined") return;
  const run = () => {
    void preloadImages(sources, width);
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(run, { timeout: 1800 });
  } else {
    window.setTimeout(run, 500);
  }
}
