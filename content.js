/* ALL THE SITE TEXT LIVES HERE. Edit the words inside the quotes, save, refresh.
   - Keep the quotes, commas and brackets exactly as they are.
   - To put a line break inside text, type <br>.
   - If you need a double quote inside text, write \" instead.
   - Image paths point into the images folder. A missing image just shows a grey box. */
const SITE = {
  name: "Joshua Abram",
  role: "Filmmaker / Visual storyteller",
  year: "Portfolio 2026",

  cover: { image: "images/hero.jpg" },

  about: {
    kicker: "01 / About", note: "A little introduction",
    heading: "Hello, I'm Joshua",
    text: "Write two or three sentences here: what he makes, what he studies, and what draws him to film. Keep it in his own voice.",
    image: "images/portrait.jpg"
  },

  skills: {
    kicker: "02 / Skills", note: "What I bring to a project",
    heading: "Ideas into images",
    items: [                       // [skill, detail, level]
      ["Directing", "Short-form narrative", "Core"],
      ["Editing", "DaVinci Resolve", "Core"],
      ["Cinematography", "Camera, lighting", "Core"],
      ["Sound", "Recording, mixing", "Working"]
    ]
  },

  selected: {
    kicker: "03 / Selected work", note: "A few things I've made",
    heading: "Selected projects",
    max: 5,                        // how many films to list here (newest/first ones in the films list below)
    linkText: "View all films"
  },

  contact: {
    kicker: "04 / Education & contact", note: "Where to find me",
    heading: "Get in touch",
    items: [                       // [line one, line two, right-hand text]
      ["University name", "Degree, field", "2024–now"],
      ["hello@example.com", "@instagram", ""]
    ]
  },

  /* FILMS PAGE. To add a film, copy one { ... } block and paste it after a comma.
     Films are numbered by position: the 1st is film 1, the 2nd is film 2, and so on.
     The site looks for these images automatically (jpg):
       images/film1-main.jpg    big still
       images/film1-poster.jpg  cover art
       images/film1-still1.jpg, film1-still2.jpg ... up to still6  (extra stills, any missing are skipped)
     youtube = the part after v= in the video link.
     Optional: colour: "#hex" to override the automatic colour. */
  films: [
    { title: "Knight to F3", role: "Writer, Director, Editor", year: "2026", meta: "Ready Aim Fire Media<br>2026, short film",
      desc: "In this quirky little world, The Man Wearing Black has to defeat a mysterious white-clothed man at the game of chess, in order to be the greatest player of the sport.", youtube: "N5aTsVL05cg" },
    { title: "Rapid Eye Ninja Movement", role: "Writer, Director, Editor", year: "2026", meta: "Ready Aim Fire Media<br>2025, short film",
      desc: "Kelly has a dream about ninjas.", youtube: "RCric8o3CtY" },
    { title: "A Chicken Dilemma", role: "Writer, Director, Editor", year: "2026", meta: "Ready Aim Fire Media<br>2025, short film",
      desc: "When a missing chicken sparks an all-out feud between two friends, things quickly spiral out of control.", youtube: "Ga9CwCGMDfo" },
  ],

  /* TIMELINE PAGE, in order. Add or remove entries freely.
     Entry images are found by position: images/timeline-1.jpg, timeline-2.jpg, ... */
  timeline: {
    figure: "images/cameraman.png",
    entries: [
      { year: "Year", title: "Where it started", text: "Born, grew up, first memory of film." },
      { year: "Year", title: "First camera", text: "The first film he shot, and on what." },
      { year: "Year", title: "Starting film school", text: "What he studies and where." },
      { year: "Year", title: "Latest film", text: "What he is working on now." }
    ]
  }
};
