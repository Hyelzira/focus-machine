// Background videos are optional: any .mp4 placed in src/assets is bundled,
// and a missing file falls back to a plain background instead of failing the build.
const videos = import.meta.glob('../assets/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function getVideo(name) {
  return videos[`../assets/${name}.mp4`];
}
