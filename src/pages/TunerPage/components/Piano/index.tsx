// src/pages/TunerPage/components/Piano/index.tsx
import { NOTES_CONFIG, PianoKeyConfig } from "./constants.ts";
import "./styles.css";

type Props = {
  targetNote: string | null;
  detectedNoteName: string | null;
  onKeyClick: (note: string) => void;
};

export const Piano = ({ targetNote, detectedNoteName, onKeyClick }: Props) => {
  return (
    // --- ГЛАВНОЕ ИЗМЕНЕНИЕ: Контейнер теперь является flex-колонкой ---
    <div className="piano-container">
      {NOTES_CONFIG.map(({ note, type }: PianoKeyConfig) => {
        const classNames = [
          "key",
          type,
          note === targetNote ? "target" : "",
          note === detectedNoteName ? "detected" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <div
            key={note}
            className={classNames}
            // Этот атрибут связывает элемент с CSS для позиционирования
            data-note={note}
            onClick={() => onKeyClick(note)}
          >
            <span className="key-label">{note}</span>
          </div>
        );
      })}
    </div>
  );
};
