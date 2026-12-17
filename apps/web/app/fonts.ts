import localFont from "next/font/local";

// Fonts are self-hosted from app/fonts/ (variable .woff2 files, OFL licence),
// so the build no longer downloads anything from Google Fonts.

// Latin body + headline
export const hanken = localFont({
  src: "./fonts/hanken-grotesk.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
});

export const sourceSerif = localFont({
  src: "./fonts/source-serif-4.woff2",
  weight: "200 900",
  variable: "--font-source-serif",
  display: "swap",
});

// Georgian script — soft, humanist faces
export const notoSansGeorgian = localFont({
  src: "./fonts/noto-sans-georgian.woff2",
  weight: "100 900",
  variable: "--font-noto-sans-georgian",
  display: "swap",
});

export const notoSerifGeorgian = localFont({
  src: "./fonts/noto-serif-georgian.woff2",
  weight: "100 900",
  variable: "--font-noto-serif-georgian",
  display: "swap",
});

export const fontVariables = [
  hanken.variable,
  sourceSerif.variable,
  notoSansGeorgian.variable,
  notoSerifGeorgian.variable,
].join(" ");
