// Mutable render state: scroll and pointer updates never trigger a React render.
export const experience = { chapter: 0, progress: 0, pointerX: 0, pointerY: 0, energy: 0, x: .21, y: .03, scale: 1, spread: 0, opacity: 1, hue: 0 };
export const chapters = [
  { id: 'opening', name: 'Emergence', x: .21, y: .03, scale: 1, spread: 0, opacity: 1, hue: 0 },
  { id: 'introduction', name: 'Intent', x: -.29, y: .02, scale: .76, spread: .4, opacity: .72, hue: .1 },
  { id: 'work', name: 'Systems', x: .29, y: .03, scale: .78, spread: 1, opacity: .38, hue: .55 },
  { id: 'capabilities', name: 'Connections', x: -.28, y: 0, scale: .62, spread: 1.5, opacity: .3, hue: 1 },
  { id: 'about', name: 'The builder', x: .29, y: 0, scale: .9, spread: .2, opacity: .28, hue: .4 },
  { id: 'tearlake', name: 'In practice', x: .28, y: .02, scale: .8, spread: 1.1, opacity: .24, hue: .1 },
  { id: 'experiments', name: 'Exploration', x: -.2, y: .05, scale: .72, spread: 1.6, opacity: .42, hue: .85 },
  { id: 'contact', name: 'Possibility', x: .29, y: .08, scale: 1.05, spread: .15, opacity: .65, hue: .2 },
] as const;
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
