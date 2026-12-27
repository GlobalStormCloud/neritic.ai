// The Neritic AI film (78 s, English voice, English captions in the picture), shown right after the hero.
// The transcript is the approved narration, one entry per scene. It is English on both pages because it is
// what the film says. Source and build: the neritic-video project (script-v6.md, v9/final/).
export const film = {
  src: '/media/neritic-film.mp4',
  poster: '/media/neritic-film-poster.webp',
  transcript: [
    'Twelve days ago, Pump 3 started to vibrate differently. Temperature, pressure and speed all looked normal. So nobody noticed.',
    'To catch a change like that, someone has to keep watching the data. Most teams have nobody to do that.',
    "That's what Neritic AI is for. It learns what normal operation looks like for each of your machines.",
    "You don't have to build or train anything. It learns from each machine's own data.",
    'When a machine starts to behave differently, you hear from Neritic AI early. It tells you in plain words what changed, since when, and which machine to look at first. So you can plan the maintenance.',
    'Sometimes a machine is just being used in a different way. Neritic AI tells you that, too.',
    'Neritic AI shows you the change. Your team decides what it means and what to do.',
    "To start, connect it to your machine's data. Then tell it when the machine was running well. If you don't have data yet, we'll send you a sensor and a small device that reads it.",
    'Neritic AI is working on a sailing ship, at sea. It monitors the engine and the shaft.',
    'Make sense of your machine noise. Book a thirty-minute demo.',
  ],
};
