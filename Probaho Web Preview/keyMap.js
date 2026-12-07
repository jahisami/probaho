export const keyMap = {
  Digit1: { normal: "১" },
  Digit2: { normal: "২" },
  Digit3: { normal: "৩" },
  Digit4: { normal: "৪" },
  Digit5: { normal: "৫" },
  Digit6: { normal: "৬" },
  Digit7: { normal: "৭" },
  Digit8: { normal: "৮" },
  Digit9: { normal: "৯" },
  Digit0: { normal: "০" },

  KeyQ: { normal: "ঙ", shift: "ং" },
  KeyW: { normal: "য়", shift: "য" },
  KeyE: { normal: "ড", shift: "ঢ" },
  KeyR: { normal: "প", shift: "ফ" },
  KeyT: { normal: "ট", shift: "ঠ" },
  KeyY: { normal: "চ", shift: "ছ" },
  KeyU: { normal: "জ", shift: "ঝ" },
  KeyI: { normal: "হ", shift: "ঞ" },
  KeyO: { normal: "গ", shift: "ঘ" },
  KeyP: { normal: "ল", shift: "ঢ়" },

  KeyA: { normal: "ৃ", shift: "ৎ" },
  KeyS: { normal: "ু", shift: "ূ" },
  KeyD: { normal: "ি", shift: "ী" },
  KeyF: { normal: "া", shift: "অ" },
  KeyG: { normal: "্", shift: "।" },
  KeyH: { normal: "ব", shift: "ভ" },
  KeyJ: { normal: "ক", shift: "খ" },
  KeyK: { normal: "ত", shift: "থ" },
  KeyL: { normal: "দ", shift: "ধ" },

  KeyZ: { normal: "ঁ", shift: "ঃ" },
  KeyX: { normal: "ো", shift: "ৌ" },
  KeyC: { normal: "ে", shift: "ৈ" },
  KeyV: { normal: "র", shift: "ড়" },
  KeyN: { normal: "ন", shift: "ণ" },
  KeyB: { normal: "স", shift: "ষ" },
  KeyM: { normal: "ম", shift: "শ" },
};

const vowelKarsString = "ািীুূৃেৈোৌ";
export const vowelKars = new Set(vowelKarsString.split(""));

export const vowelsThatCantHaveKar = new Set("অআইঈউঊএঐওঔ".split(""));

export const whoCanHaveKar = new Set(
  "কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশসষহড়ঢ়য়".split(""),
);

export const vowelConversionMap = {
  "া": "আ",
  "ি": "ই",
  "ী": "ঈ",
  "ু": "উ",
  "ূ": "ঊ",
  "ৃ": "ঋ",
  "ে": "এ",
  "ৈ": "ঐ",
  "ো": "ও",
  "ৌ": "ঔ",
};

export const otherLinkerConverts = {
  য়: "্য",
  "্": "্\u200C",
};

export const prevKar = new Set("িেৈ".split(""));
