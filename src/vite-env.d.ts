/// <reference types="vite/client" />

// Vite ImageTools query imports (e.g. image.png?w=800&format=webp&as=srcset)
declare module "*.png*" {
  const src: string;
  export default src;
}

declare module "*.jpg*" {
  const src: string;
  export default src;
}

declare module "*.jpeg*" {
  const src: string;
  export default src;
}

declare module "*.webp*" {
  const src: string;
  export default src;
}

declare module "*.avif*" {
  const src: string;
  export default src;
}

