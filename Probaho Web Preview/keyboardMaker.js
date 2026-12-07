import { settings, toggleSettings } from "./main.js";

let keyboard = document.querySelector(".keyboard");

window.addEventListener("DOMContentLoaded", () => {
  if (!keyboard) {
    keyboard = document.querySelector(".keyboard");
  }

  const visualPositionToggle = document.querySelector("#visualPosition");
  const smartVowelToggle = document.querySelector("#smartVowel");

  if (settings.smartVowels === true) {
    smartVowelToggle.classList.add("active");
  }
  if (settings.visualPosition === true) {
    visualPositionToggle.classList.add("active");
  }

  visualPositionToggle.addEventListener("click", () => {
    visualPositionToggle.classList.toggle("active");
    // if (settings.visualPosition === true) {
    //   settings.visualPosition === false;
    // } else settings.visualPosition === true;
    toggleSettings("visualPosition");
  });

  smartVowelToggle.addEventListener("click", () => {
    smartVowelToggle.classList.toggle("active");
    // if (settings.smartVowels === true) {
    //   settings.smartVowels === false;
    // } else settings.smartVowels === true;
    toggleSettings("smartVowels");
  });
});

const keyMap = [
  [
    "KeyQ",
    "KeyW",
    "KeyE",
    "KeyR",
    "KeyT",
    "KeyY",
    "KeyU",
    "KeyI",
    "KeyO",
    "KeyP",
  ],
  ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL"],
  ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma"],
];

const keyAssignment = {
  KeyQ: { normal: "ঙ", shift: "ং", addA: "", addB: "" },
  KeyW: { normal: "য়", shift: "য", addA: "্য", addB: "" },
  KeyE: { normal: "ড", shift: "ঢ", addA: "", addB: "" },
  KeyR: { normal: "প", shift: "ফ", addA: "", addB: "" },
  KeyT: { normal: "ট", shift: "ঠ", addA: "", addB: "" },
  KeyY: { normal: "চ", shift: "ছ", addA: "", addB: "" },
  KeyU: { normal: "জ", shift: "ঝ", addA: "", addB: "" },
  KeyI: { normal: "হ", shift: "ঞ", addA: "", addB: "" },
  KeyO: { normal: "গ", shift: "ঘ", addA: "", addB: "" },
  KeyP: { normal: "ল", shift: "ঢ়", addA: "", addB: "" },

  KeyA: { normal: "ৃ", shift: "ৎ", addA: "ঋ", addB: "" },
  KeyS: { normal: "ু", shift: "ূ", addA: "উ", addB: "ঊ" },
  KeyD: { normal: "ি", shift: "ী", addA: "ই", addB: "ঈ" },
  KeyF: { normal: "া", shift: "অ", addA: "আ", addB: "" },
  KeyG: { normal: "্", shift: "।", addA: "ZWNJ", addB: "" },
  KeyH: { normal: "ব", shift: "ভ", addA: "", addB: "" },
  KeyJ: { normal: "ক", shift: "খ", addA: "", addB: "" },
  KeyK: { normal: "ত", shift: "থ", addA: "", addB: "" },
  KeyL: { normal: "দ", shift: "ধ", addA: "", addB: "" },

  KeyZ: { normal: "ঁ", shift: "ঃ", addA: "", addB: "" },
  KeyX: { normal: "ো", shift: "ৌ", addA: "ও", addB: "ঔ" },
  KeyC: { normal: "ে", shift: "ৈ", addA: "এ", addB: "ঐ" },
  KeyV: { normal: "র", shift: "ড়", addA: "", addB: "" },
  KeyN: { normal: "ন", shift: "ণ", addA: "", addB: "" },
  KeyB: { normal: "স", shift: "ষ", addA: "", addB: "" },
  KeyM: { normal: "ম", shift: "শ", addA: "", addB: "" },
  Comma: { normal: "," },
};

if (keyboard) {
  keyMap.forEach((row) => {
    const rowElem = document.createElement("div");
    rowElem.className = "keyboard-row";

    row.forEach((keyCode) => {
      //   if (keyAssignment[keyCode]) {
      rowElem.appendChild(makeKey(keyCode, keyAssignment[keyCode]));
      //   }
    });

    keyboard.appendChild(rowElem);
  });
}

function makeKey(keyName, keyObject) {
  const key = document.createElement("div");
  key.className = "key";
  key.setAttribute("data-keyName", keyName);

  const rowone = document.createElement("div");
  rowone.className = "key-row-1";
  const rowtwo = document.createElement("div");
  rowtwo.className = "key-row-2";

  if (keyObject && keyObject.normal) {
    rowtwo.appendChild(getSpan(keyObject.normal));
    rowtwo.appendChild(getSpan(keyObject.addA ? keyObject.addA : ""));
    rowone.appendChild(getSpan(keyObject.shift ? keyObject.shift : ""));
    rowone.appendChild(getSpan(keyObject.addB ? keyObject.addB : ""));

    key.classList.add("enabled");
  }

  key.append(rowone, rowtwo);

  return key;
}

function getSpan(innerText) {
  const span = document.createElement("span");
  span.className = "key-span";
  span.textContent = innerText;

  return span;
}
