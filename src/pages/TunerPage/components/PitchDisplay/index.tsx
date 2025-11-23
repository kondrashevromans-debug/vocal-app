// src/pages/TunerPage/components/PitchDisplay/index.tsx
import { NoteData } from "../../../../hooks/usePitchDetector";
import "./styles.css";

// Это 'настройки' или данные, которые компонент получает, чтобы знать, что отображать.
type Props = {
  detectedNote: NoteData | null;
  targetNote: string | null;
  isListening: boolean;
};

// Вспомогательная функция для определения цвета фона
const getDisplayState = (
  detectedNote: NoteData | null,
  targetNote: string | null
): string => {
  if (!detectedNote || !targetNote) return "";
  if (detectedNote.noteName === targetNote) {
    if (Math.abs(detectedNote.cents) < 15) return "correct";
    return "octave-miss"; // Если центы большие, но нота верная
  }
  if (
    detectedNote.noteName.slice(0, -1) === targetNote.slice(0, -1) &&
    detectedNote.noteName !== targetNote
  ) {
    return "octave-miss"; // Не та октава
  }
  return "wrong"; // Совсем не та нота
};

export const PitchDisplay = ({
  detectedNote,
  targetNote,
  isListening,
}: Props) => {
  const displayState = getDisplayState(detectedNote, targetNote);
  const noteName = detectedNote?.noteName.slice(0, -1) ?? "--";
  const octave = detectedNote?.noteName.slice(-1) ?? "";

  const cents = detectedNote?.cents ?? 0;
  const indicatorPosition = 50 + Math.max(-50, Math.min(50, cents)); // от 0 до 100

  return (
    <div className={`output-display ${displayState}`}>
      <div className="note-display">
        <span id="note">{noteName}</span>
        <span id="octave">{octave}</span>
        {/* Кнопка эталонного тона появится позже, когда добавим логику */}
      </div>

      <div className="details-display">
        <div id="target-note-display">
          {targetNote ? `Цель: ${targetNote}` : ""}
        </div>

        <div id="cents">
          {detectedNote
            ? `Отклонение: ${cents.toFixed(0)} cents`
            : isListening
            ? "Пойте в микрофон..."
            : "Нажмите 'Начать'"}
        </div>

        <div className="tuner-container">
          <div className="tuner-bar">
            <div
              id="tuner-indicator"
              style={{
                opacity: detectedNote ? 1 : 0,
                left: `${indicatorPosition}%`,
              }}
            ></div>
          </div>
        </div>
        {/* Область с прогрессом появится позже */}
      </div>
    </div>
  );
};
