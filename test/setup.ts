import '@testing-library/jest-dom/vitest';

// jsdom leaves these out
if (!Element.prototype.scrollTo) Element.prototype.scrollTo = function (this: Element, o?: ScrollToOptions | number) { if (typeof o === 'object' && o && o.top != null) (this as HTMLElement).scrollTop = o.top; } as Element['scrollTo'];
if (!Element.prototype.scrollIntoView) Element.prototype.scrollIntoView = function () {};
if (!window.matchMedia) window.matchMedia = ((q: string) => ({ matches: false, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false })) as typeof window.matchMedia;
if (typeof CSS === 'undefined' || !CSS.escape) (globalThis as { CSS?: unknown }).CSS = { escape: (s: string) => s.replace(/[^\w-]/g, c => '\\' + c) };
Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn(() => Promise.resolve()) }, configurable: true });
