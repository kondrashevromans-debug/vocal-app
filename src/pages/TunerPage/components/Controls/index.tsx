// src/pages/TunerPage/components/Controls/index.tsx
import "./styles.css";

type Props = {
  isListening: boolean;
  isFrozen: boolean;
  onStartStop: () => void;
  onToggleFreeze: () => void;
};

export const Controls = ({
  isListening,
  isFrozen,
  onStartStop,
  onToggleFreeze,
}: Props) => {
  return (
    <div className="controls">
      {/* Кнопки для смены октав пока просто заглушки, их можно реализовать позже */}
      <button className="octave-btn" disabled>
        ▼
      </button>
      <div className="main-controls">
        <button
          id="startButton"
          className={isListening ? "listening" : ""}
          onClick={onStartStop}
        >
          {isListening ? "Стоп" : "Старт"}
        </button>
        <button
          id="holdButton"
          className={isFrozen ? "active" : ""}
          onClick={onToggleFreeze}
        >
          {isFrozen ? "Разморозить" : "Заморозить"}
        </button>
      </div>
      <button className="octave-btn" disabled>
        ▲
      </button>
    </div>
  );
};
