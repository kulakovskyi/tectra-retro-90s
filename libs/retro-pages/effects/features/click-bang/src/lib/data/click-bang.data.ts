export const WORDS = [
  'POW!',
  'BAM!',
  'CLICK!',
  'WOW!',
  'ZAP!',
  'BOING!',
  'OUCH!',
  'KAPOW!',
  'MEOW!',
  'YEAH!',
  'BONK!',
  'RAD!',
];

export const COLORS = [
  ['#ffff00', '#ff0000'],
  ['#ff00ff', '#ffff00'],
  ['#00ffff', '#0000ff'],
  ['#00ff00', '#cc00cc'],
  ['#ff6600', '#ffffff'],
];

export const STAR = Array.from({ length: 24 }, (_, index) => {
  const angle = (index / 24) * Math.PI * 2;
  const radius = index % 2 ? 33 : 50;
  return `${(50 + Math.cos(angle) * radius).toFixed(1)}% ${(50 + Math.sin(angle) * radius).toFixed(1)}%`;
}).join(', ');
