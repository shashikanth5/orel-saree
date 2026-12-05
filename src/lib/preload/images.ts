export function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

export function preloadImages(sources: string[]) {
  return Promise.all(sources.map(preloadImage));
}
