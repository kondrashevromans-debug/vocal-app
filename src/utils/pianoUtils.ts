export interface PianoKey {
  note: string; // Например, "C#4"
  isBlack: boolean;
}

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const BLACK_KEYS = ["C#", "D#", "F#", "G#", "A#"];

export const generatePianoKeys = (): PianoKey[] => {
  const keys: PianoKey[] = [];
  // Генерируем ноты от C1 до B6
  for (let octave = 1; octave <= 6; octave++) {
    for (const note of NOTES) {
      keys.push({
        note: `${note}${octave}`,
        isBlack: BLACK_KEYS.includes(note),
      });
    }
  }
  // Добавляем C7 отдельно
  keys.push({ note: "C7", isBlack: false });

  return keys;
};

// Функция для преобразования "C#4" в имя файла "Cs4.mp3"
export const noteToFileName = (note: string): string => {
  return note.replace("#", "s") + ".mp3";
};
