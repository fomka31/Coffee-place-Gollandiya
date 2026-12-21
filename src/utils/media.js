// Minimal warm-palette inline SVG fallback used if external Pexels photo fails to load
export function createWarmFallbackDataUri(label = 'Голландия') {
  const safeText = String(label || 'Голландия').slice(0, 32).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${safeText}">
    <rect width="800" height="600" fill="#EFE9E0"/>
    <circle cx="400" cy="272" r="96" fill="#E5DCD0"/>
    <path d="M352 252h96v34a44 44 0 0 1-44 44h-8a44 44 0 0 1-44-44v-34z" fill="none" stroke="#915538" stroke-width="5" stroke-linejoin="round"/>
    <path d="M448 264h14a16 16 0 0 1 0 32h-14" fill="none" stroke="#915538" stroke-width="5" stroke-linecap="round"/>
    <path d="M380 232c0-10 8-12 8-22M404 232c0-10 8-12 8-22M428 232c0-10 8-12 8-22" fill="none" stroke="#915538" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
    <text x="400" y="420" text-anchor="middle" fill="#665A50" font-family="Georgia, serif" font-size="28" letter-spacing="1">${safeText}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
