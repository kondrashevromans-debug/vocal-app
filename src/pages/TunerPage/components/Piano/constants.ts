// src/pages/TunerPage/components/Piano/constants.ts

export type PianoKeyConfig = {
  note: string;
  type: "white" | "black";
};

const NOTE_STRINGS = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];
const MIN_NOTE_NUM = 24; // C1
const MAX_NOTE_NUM = 96; // C8

// Генерируем простой массив нот, идущих СНИЗУ ВВЕРХ
export const NOTES_CONFIG: PianoKeyConfig[] = Array.from(
  { length: MAX_NOTE_NUM - MIN_NOTE_NUM + 1 },
  (_, i) => {
    const noteNum = MIN_NOTE_NUM + i;
    const noteName = NOTE_STRINGS[noteNum % 12];
    const octave = Math.floor(noteNum / 12) - 1;
    const note = `${noteName}${octave}`;
    const type = noteName.includes("#") ? "black" : "white";

    return { note, type };
  }
);
