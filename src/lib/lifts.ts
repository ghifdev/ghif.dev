// Shared by the server render and the "Add 5 kg" buttons.

export const lifts = [
  { name: 'Squat', best: 110 },
  { name: 'Bench', best: 80 },
  { name: 'Deadlift', best: 140 },
];

export const STEP = 5;
export const MAX_EXTRA = 40;

const BAR_KG = 20;
// kg, height, width, colour
const PLATES = [
  [25, 116, 15, '#ff5a43'],
  [20, 116, 13, '#16263f'],
  [10, 82, 11, '#cfdae6'],
  [5, 58, 9, '#cfdae6'],
  [2.5, 44, 7, '#16263f'],
] as const;

export const liftLabel = (name: string, kg: number) => `${name}, ${kg} kg on the bar`;

export const totalLabel = (extra: number) =>
  `Total: ${lifts.reduce((sum, lift) => sum + lift.best + extra, 0)} kg`;

/** SVG rects for the plates on both ends of the bar, in a 420 x 124 viewBox. */
export function platesSvg(kg: number): string {
  let side = (kg - BAR_KG) / 2;
  let x = 312;
  let svg = '';
  for (const [size, h, w, fill] of PLATES) {
    for (; side >= size; side -= size) {
      for (const left of [x, 420 - x - w]) {
        svg += `<rect x="${left}" y="${62 - h / 2}" width="${w}" height="${h}" rx="3" fill="${fill}"/>`;
      }
      x += w + 2;
    }
  }
  return svg;
}
