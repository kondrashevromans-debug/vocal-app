// src/pages/TunerPage/components/PitchGraph/index.tsx
import { useRef, useEffect } from "react";
import {
  noteToNoteNum,
  noteNumToY,
  WHITE_KEY_HEIGHT_PX,
  TOTAL_PIANO_HEIGHT,
} from "./canvasUtils.ts";
import "./styles.css";

type Props = {
  pitchHistory: (number | null)[];
  targetNote: string | null;
};
const PITCH_HISTORY_SIZE = 200;

export const PitchGraph = ({ pitchHistory, targetNote }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();

    // <-- ИЗМЕНЕНИЕ: Высота canvas теперь равна полной высоте пианино
    canvas.width = rect.width * dpr;
    canvas.height = TOTAL_PIANO_HEIGHT * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${TOTAL_PIANO_HEIGHT}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = TOTAL_PIANO_HEIGHT; // <-- ИЗМЕНЕНИЕ: Используем полную высоту для расчетов

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);

    if (targetNote) {
      const noteNum = noteToNoteNum(targetNote);
      if (noteNum !== null) {
        const y = noteNumToY(noteNum, height);
        ctx.fillStyle = "rgba(0, 123, 255, 0.2)";
        ctx.fillRect(
          0,
          y - WHITE_KEY_HEIGHT_PX / 2,
          width,
          WHITE_KEY_HEIGHT_PX
        );
      }
    }

    // ... остальная логика отрисовки ...
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 1;
    const whiteKeysCount = height / WHITE_KEY_HEIGHT_PX;
    for (let i = 0; i <= whiteKeysCount; i++) {
      const yLine = i * WHITE_KEY_HEIGHT_PX;
      ctx.beginPath();
      ctx.moveTo(0, yLine);
      ctx.lineTo(width, yLine);
      ctx.stroke();
    }

    ctx.strokeStyle = "#ffc107";
    ctx.lineWidth = 2;
    ctx.beginPath();
    let lastPointWasNull = true;
    for (let i = 0; i < pitchHistory.length; i++) {
      const pitch = pitchHistory[i];
      const x = (i / PITCH_HISTORY_SIZE) * width;
      if (pitch !== null) {
        const y = noteNumToY(pitch, height); // <-- ИЗМЕНЕНИЕ: Передаем правильную высоту
        if (lastPointWasNull) {
          ctx.moveTo(x, y);
          lastPointWasNull = false;
        } else {
          ctx.lineTo(x, y);
        }
      } else {
        lastPointWasNull = true;
      }
    }
    ctx.stroke();
  }, [pitchHistory, targetNote]);

  return (
    <div className="canvas-viewport" ref={containerRef}>
      <canvas ref={canvasRef} />
    </div>
  );
};
