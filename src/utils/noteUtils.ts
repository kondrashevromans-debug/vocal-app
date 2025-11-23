const A4_FREQUENCY = 440.0;
const A4_MIDI_NUMBER = 69;
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Конвертирует MIDI номер в название ноты (например, 69 -> "A4")
export function midiToNoteName(midi: number): string {
  const octave = Math.floor(midi / 12) - 1;
  const noteIndex = midi % 12;
  return NOTES[noteIndex] + octave;
}

// Конвертирует частоту в MIDI номер (может быть дробным)
export function frequencyToMidi(frequency: number): number {
  return 12 * Math.log2(frequency / A4_FREQUENCY) + A4_MIDI_NUMBER;
}

// Главная функция: получает частоту и возвращает полную информацию о ноте
export function getNoteData(frequency: number): {
  noteName: string;
  cents: number;
} {
  const midi = frequencyToMidi(frequency);
  const midiInt = Math.round(midi);
  const noteName = midiToNoteName(midiInt);

  // Рассчитываем отклонение в центах
  const cents = Math.floor((midi - midiInt) * 100);

  return { noteName, cents };
}
// Конвертирует имя ноты в её MIDI номер
export function noteNameToMidi(noteName: string): number {
  const noteStr = noteName.slice(0, -1);
  const octaveStr = noteName.slice(-1);

  const noteIndex = NOTES.indexOf(noteStr);
  const octave = parseInt(octaveStr, 10);

  return noteIndex + (octave + 1) * 12;
}
