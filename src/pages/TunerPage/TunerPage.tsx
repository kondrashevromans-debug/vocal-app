// src/pages/TunerPage/TunerPage.tsx
import { useState, useEffect } from "react";
import { usePitchDetector } from "../../hooks/usePitchDetector";
import { PitchDisplay } from "./components/PitchDisplay";
import { Piano } from "./components/Piano";
import { PitchGraph } from "./components/PitchGraph";
import { Controls } from "./components/Controls";
import { LoadingIndicator } from "./components/LoadingIndicator";
import { noteToFileName } from "../../utils/pianoUtils";
import "./TunerPage.css";

const PITCH_HISTORY_SIZE = 200;
const audioPlayer = new Audio();

type Props = {
  onNavigateBack: () => void;
};

export default function TunerPage({ onNavigateBack }: Props) {
  const [targetNote, setTargetNote] = useState<string | null>("C4");
  const [isFrozen, setIsFrozen] = useState(false);
  const [pitchHistory, setPitchHistory] = useState<(number | null)[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const {
    note: detectedNote,
    isListening,
    startListening,
    stopListening,
  } = usePitchDetector();

  useEffect(() => {
    const initialize = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      await startListening();
      setIsLoading(false);
    };
    initialize();
    return () => {
      stopListening();
    };
  }, []);

  useEffect(() => {
    // <-- ИЗМЕНЕНИЕ: Логика автоскролла теперь не нужна в Piano,
    // так как scrollIntoView найдет .main-content как ближайший контейнер
    if (isListening && !isFrozen) {
      const newPitch = detectedNote?.frequency ?? null;
      setPitchHistory((prev) => {
        const history = [...prev, newPitch];
        if (history.length > PITCH_HISTORY_SIZE) {
          return history.slice(history.length - PITCH_HISTORY_SIZE);
        }
        return history;
      });
    }
  }, [detectedNote, isListening, isFrozen]);

  const handleKeyClick = (note: string) => {
    setTargetNote(note);
    try {
      const fileName = noteToFileName(note);
      audioPlayer.src = `/samples/${fileName}`;
      audioPlayer.play();
    } catch (e) {
      console.error("Ошибка воспроизведения звука:", e);
    }
  };

  const handleStartStop = () => {
    if (isListening) {
      stopListening();
      setPitchHistory([]);
    } else {
      startListening();
    }
  };

  return (
    <div className="app-container-tuner">
      {isLoading && <LoadingIndicator text="Калибровка микрофона..." />}
      <header className="header-with-back">
        <button onClick={onNavigateBack} className="back-button">
          {"‹ Назад"}
        </button>
        <h2>Проверка на попадание в ноты</h2>
      </header>

      <PitchDisplay
        detectedNote={detectedNote}
        targetNote={targetNote}
        isListening={isListening}
      />

      <main className="main-content">
        {/* Теперь Piano и PitchGraph лежат рядом и управляются CSS */}
        <Piano
          targetNote={targetNote}
          detectedNoteName={detectedNote?.noteName ?? null}
          onKeyClick={handleKeyClick}
        />
        <PitchGraph pitchHistory={pitchHistory} targetNote={targetNote} />
      </main>

      <Controls
        isListening={isListening}
        isFrozen={isFrozen}
        onStartStop={handleStartStop}
        onToggleFreeze={() => setIsFrozen((prev) => !prev)}
      />
    </div>
  );
}
