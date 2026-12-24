export const isChromium = () =>
  // Only Chromium has this API
  typeof navigator !== 'undefined' && 'userAgentData' in navigator;

// What the browser lacks to run projects (WebContainers), or null
export const getMissingSupport = (): string | null => {
  if (typeof window === 'undefined') return null;
  if (!window.isSecureContext) return 'The page must be opened by HTTPS or from localhost.';
  if (typeof WebAssembly === 'undefined') return 'This browser does not support WebAssembly.';
  if (typeof SharedArrayBuffer === 'undefined' || !window.crossOriginIsolated) {
    return 'This browser does not isolate the page, which is needed to run projects. It can be caused by a private window or blocked service workers.';
  }
  return null;
};
