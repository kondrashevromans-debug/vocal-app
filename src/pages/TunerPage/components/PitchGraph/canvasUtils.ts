// src/pages/TunerPage/components/PitchGraph/canvasUtils.ts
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
const A4 = 440;
const C0 = A4 * Math.pow(2, -4.75);

export const WHITE_KEY_HEIGHT_PX = 50;
export const TOTAL_WHITE_KEYS = Array.from(
  { length: MAX_NOTE_NUM - MIN_NOTE_NUM + 1 },
  (_, i) => MIN_NOTE_NUM + i
).filter((n) => !NOTE_STRINGS[n % 12].includes("#")).length;

export const TOTAL_PIANO_HEIGHT = TOTAL_WHITE_KEYS * WHITE_KEY_HEIGHT_PX;

export function noteToNoteNum(note: string): number | null {
  const noteNameOnly = note.replace(/[0-9-]/g, "");
  const octave = parseInt(note.slice(-1), 10);
  const noteIndex = NOTE_STRINGS.indexOf(noteNameOnly);
  if (noteIndex === -1) return null;
  return (octave + 1) * 12 + noteIndex;
}

function frequencyToFloatNoteNum(frequency: number): number {
  return 12 * Math.log2(frequency / C0);
}

// <-- ИЗМЕНЕНИЕ: Функция теперь принимает общую высоту пианино, а не холста
export function noteNumToY(pitch: number, totalPianoHeight: number): number {
  const noteNumFloat = pitch > 127 ? frequencyToFloatNoteNum(pitch) : pitch;
  // <-- ИЗМЕНЕНИЕ: Расчет теперь всегда идет относительно полного диапазона
  const positionRatio =
    (MAX_NOTE_NUM - noteNumFloat) / (MAX_NOTE_NUM - MIN_NOTE_NUM);
  return positionRatio * totalPianoHeight;
}
