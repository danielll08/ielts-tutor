/**
 * One warm, earthy colour family for the whole app. Tailwind's default hues (emerald, rose, sky, ...)
 * are remapped onto these so status colours, badges and icons sit in the same tone as the terracotta accent.
 */
const scale = (v) => Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((k, i) => [k, v[i]]));

// Muted olive — success / correct
const moss = scale(['#f3f4ec', '#e5e8d6', '#cdd3b2', '#b0b98a', '#94a06a', '#7b8752', '#646f42', '#4f5835', '#3f462c', '#343a26', '#1c2013']);
// Soft brick — errors / hard
const brick = scale(['#faf0ed', '#f4ddd6', '#e9bcb0', '#da9584', '#c9705d', '#b55644', '#9c4536', '#81382d', '#6a3028', '#582a24', '#301410']);
// Honey ochre — warnings / medium / highlights
const ochre = scale(['#fbf5e8', '#f5e8c8', '#ebd394', '#dfb960', '#d4a23f', '#bf8a2c', '#a26f23', '#835620', '#6c4620', '#5b3b1e', '#331f0d']);
// Dusty plum — secondary categories
const plum = scale(['#f7f1f4', '#eee1e8', '#dcc4d1', '#c4a0b3', '#a97b92', '#926279', '#7b4f64', '#654153', '#553846', '#48313d', '#29181f']);
// Warm greige — neutrals and former "info" blues
const greige = scale(['#f8f5f0', '#f2ede6', '#e6dfd5', '#d3c9bc', '#a99e92', '#82776d', '#685e55', '#534a43', '#3d3631', '#2e2925', '#1d1916']);

module.exports = {
  emerald: moss, green: moss, teal: moss, lime: moss,
  rose: brick, red: brick, pink: brick,
  amber: ochre, yellow: ochre, orange: ochre,
  purple: plum, violet: plum, indigo: plum, fuchsia: plum,
  sky: greige, blue: greige, cyan: greige,
  stone: greige, slate: greige, gray: greige, zinc: greige, neutral: greige,
};
