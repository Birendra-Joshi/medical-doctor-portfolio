/**
 * Performance optimization utilities
 */

export const preloadImage = (src: string): void => {
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.href = src;
  document.head.appendChild(link);
};

export const prefetchRoute = (href: string): void => {
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.href = href;
  document.head.appendChild(link);
};

export const reportWebVitals = (
  metric: {
    name: string;
    value: number;
    id: string;
    navigationType?: string;
  }
): void => {
  // Send to analytics service
  console.log("Web Vital:", metric);
};
