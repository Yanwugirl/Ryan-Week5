// versions.js
// Every version of the falling circle. The circle is always the same;
// only the sound (and when it plays) changes.
//
// sound:  which synthesised sound to play at each impact (see app.js)
// offset: seconds between the moment of contact and the sound
//         (positive = late, negative = early)
// inFilm: true for the four versions in the original Week 5 film

const VERSIONS = [
  {
    id: "01", name: "Silence", sound: "none", offset: 0, inFilm: true,
    text: "No sound."
  },
  {
    id: "02", name: "Dry knock", sound: "dry", offset: 0, inFilm: true,
    text: "A short, dry sound on contact."
  },
  {
    id: "03", name: "Ring", sound: "ring", offset: 0, inFilm: true,
    text: "A ringing sound on contact."
  },
  {
    id: "04", name: "Late ring", sound: "ring", offset: 0.3, inFilm: true,
    text: "The same ring, 0.3 seconds after contact."
  },
  {
    id: "05", name: "Early knock", sound: "dry", offset: -0.15, inFilm: false,
    text: "The dry sound, 0.15 seconds before contact."
  },
  {
    id: "06", name: "Heavy thud", sound: "thud", offset: 0, inFilm: false,
    text: "A low, dull sound on contact."
  },
  {
    id: "07", name: "Glass", sound: "glass", offset: 0, inFilm: false,
    text: "A bright, short ring on contact."
  }
];

// the answers a viewer can give
const MATERIALS = ["Rubber", "Plastic", "Wood", "Metal", "Glass", "Stone", "Not sure"];
