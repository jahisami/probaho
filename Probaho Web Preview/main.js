import {
  keyMap,
  vowelKars,
  vowelsThatCantHaveKar,
  vowelConversionMap,
  prevKar,
  otherLinkerConverts,
  whoCanHaveKar,
} from "./keyMap.js";

export const settings = {
  visualPosition: false,
  smartVowels: true,
  isEnabled: true,
};

export function toggleSettings(setting) {
  if (settings[setting] === true) {
    settings[setting] = false;
  } else settings[setting] = true;
}

let carry = "";
const resetCarryKeys = new Set([
  "Backspace",
  "Enter",
  "Space",
  "Escape",
  "Tab",
]);

window.addEventListener("keydown", (e) => {
  write(e);
});

function write(keydownEvent) {
  // checks if keyboard input is enabled
  if (settings.isEnabled !== true) return;

  if (keydownEvent.ctrlKey || keydownEvent.altKey || keydownEvent.metaKey)
    return;

  // checks if any keyboard input is focused
  const focusedElement = getFocused();
  if (!focusedElement) return;

  if (
    settings.visualPosition &&
    carry &&
    resetCarryKeys.has(keydownEvent.code)
  ) {
    carry = "";
    if (keydownEvent.code === "Backspace") {
      keydownEvent.preventDefault();
    }
  }

  // checks if shift is pressed
  const shiftEnabled = keydownEvent.shiftKey;
  const shiftText = shiftEnabled === true ? "shift" : "normal";

  // checks if keymap contains the keypress, if not it fallsback to default behaviour
  if (!keyMap[keydownEvent.code]) return;
  if (!keyMap[keydownEvent.code][shiftText]) {
    return;
  }
  keydownEvent.preventDefault();

  // gets input char and last char of the input
  let char = keyMap[keydownEvent.code][shiftText];
  let cursorPosition = focusedElement.selectionStart;
  const lastChar = focusedElement.value[cursorPosition - 1];

  // if visual position not enabled
  if (settings.visualPosition === false) {
    // if smart vowels is enabled. it converts vowel signs (kar) to corresponding vowels if the previous char doesn't support attaching a kar
    if (settings.smartVowels === true && vowelKars.has(char)) {
      if (
        !whoCanHaveKar.has(lastChar) ||
        vowelKars.has(lastChar) ||
        lastChar === " " ||
        !lastChar
      ) {
        if (vowelConversionMap[char]) {
          if (lastChar === "্") {
            deleteAtCursor(focusedElement);
          }
          char = vowelConversionMap[char];
        }
      }
    }
  }

  // if visual position is enabled
  if (settings.visualPosition === true) {
    if (
      settings.smartVowels === true &&
      vowelKars.has(char) &&
      !prevKar.has(char)
    ) {
      if (
        (!whoCanHaveKar.has(lastChar) ||
          vowelKars.has(lastChar) ||
          lastChar === " " ||
          !lastChar) &&
        lastChar !== "ে"
      ) {
        if (vowelConversionMap[char]) {
          if (lastChar === "্") {
            deleteAtCursor(focusedElement);
          }
          char = vowelConversionMap[char];
        }
      }
    }

    if (carry) {
      if (!vowelKars.has(char)) {
        char += carry;
        carry = "";
      } else {
        if (prevKar.has(char)) {
          carry = char;
          char = "";
        } else {
          carry = "";
        }
      }
    } else {
      if (prevKar.has(char)) {
        carry = char;
        char = "";
      }
    }

    // handling multiple consonent cunjunction with visual kar positioning
    const prevOfLastChar = focusedElement.value[cursorPosition - 2];
    if (lastChar === "্" && prevKar.has(prevOfLastChar)) {
      if (!vowelConversionMap[char] && !otherLinkerConverts[char]) {
        deleteAtCursor(focusedElement);
        deleteAtCursor(focusedElement);
        char = `্${char}${prevOfLastChar}`;
      }
    }

    // if (prevKar.has(lastChar) && char === "্") {
    //   carry = lastChar;
    //   deleteAtCursor(focusedElement);
    // }

    // handling oou
    if (lastChar === "ে" && new Set(["া", "ৌ"]).has(char)) {
      deleteAtCursor(focusedElement);
      if (char === "া") {
        char = "ো";
      } else {
        char = "ৌ";
      }
    }
  }

  // generating vowels and special linkers through linking
  if (lastChar === "্") {
    const charBeforeHasanta = focusedElement.value[cursorPosition - 2];

    if (vowelConversionMap[char]) {
      char = vowelConversionMap[char];
      deleteAtCursor(focusedElement);
    } else if (otherLinkerConverts[char]) {
      if (char === "য়" && charBeforeHasanta === "র") {
        // Keep the Hasanta (্) and insert ZWJ (\u200D) + য so it renders as র‍্য (e.g., র‍্যাব)
        char = "\u200D্য";
        deleteAtCursor(focusedElement);
      } else {
        char = otherLinkerConverts[char];
        deleteAtCursor(focusedElement);
      }
    } else if (settings.visualPosition && carry && vowelConversionMap[carry]) {
      char = vowelConversionMap[carry];
      carry = "";
      deleteAtCursor(focusedElement);
    }
  }

  // places the input char in the place
  focusedElement.setRangeText(
    char,
    focusedElement.selectionStart,
    focusedElement.selectionEnd,
    "end",
  );

  // dispatches input event
  focusedElement.dispatchEvent(new Event("input", { bubbles: true }));
}

function deleteAtCursor(input) {
  const start = input.selectionStart;
  const end = input.selectionEnd;

  const deleteFrom = Math.max(0, start - 1);

  input.value = input.value.slice(0, deleteFrom) + input.value.slice(end);
  input.setSelectionRange(deleteFrom, deleteFrom);
}

function getFocused() {
  const active = document.activeElement;
  const isInputFocused =
    active &&
    (active.tagName === "INPUT" ||
      active.tagName === "TEXTAREA" ||
      active.isContentEditable);

  return isInputFocused ? active : null;
}
