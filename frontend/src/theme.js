// Wasteland × Cyberpunk Pink Neon theme
export const T = {
  bgRoot:   "#070402",   // near-black, warm
  bgCard:   "#0e0600",   // dark maroon-black
  bgPanel:  "#080400",
  bgInner:  "#050200",

  border:   "#2a1000",   // rust border
  borderHi: "#4a2000",

  red:      "#cc1100",   // primary blood red
  redHi:    "#ff2200",   // bright red
  rust:     "#cc5500",   // rust/dark orange
  amber:    "#e08000",   // amber accent
  gold:     "#d4aa00",   // aged gold

  // Cyberpunk pink neon — primary accent
  neon:     "#ff2288",   // hot pink neon
  neonDim:  "#cc1166",   // dimmer pink
  neonSoft: "#ff66bb",   // soft pink (subtle accents)

  // Text — white/silver scale
  textPri:  "#f0e8e0",   // near-white warm
  textSil:  "#c8b8a8",   // warm silver
  textSub:  "#a09080",   // readable mid
  textDim:  "#706050",   // dim but legible

  // Luck tiers
  luck10:   "#d4aa00",
  luck8:    "#cc2200",
  luck6:    "#994400",
  luck4:    "#4a2200",

  // Pixel-art style helpers
  px0: "0",
  shadow: (c) => `2px 2px 0px ${c}88`,
  glow: (c) => `0 0 0 1px ${c}44, 0 0 6px ${c}33`,
};
