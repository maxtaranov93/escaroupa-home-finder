// ImageTools (vite-imagetools) TypeScript shims for query-string image imports
// Keeps TS happy for imports like: "@/assets/foo.png?w=800&format=webp&as=srcset"

declare module "@/assets/*.png?*" {
  const src: string;
  export default src;
}

declare module "@/assets/*.jpg?*" {
  const src: string;
  export default src;
}

declare module "@/assets/*.jpeg?*" {
  const src: string;
  export default src;
}

declare module "@/assets/*.webp?*" {
  const src: string;
  export default src;
}

declare module "@/assets/*.avif?*" {
  const src: string;
  export default src;
}

// Fallback: any image import that includes a query string
declare module "*?*" {
  const src: string;
  export default src;
}
