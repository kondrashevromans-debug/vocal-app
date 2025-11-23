import { useState, useEffect, useRef } from "react";
import { PitchDetector } from "pitchy";
import { getNoteData } from "../utils/noteUtils.ts";

export interface NoteData {
  noteName: string;
  cents: number;
  frequency: number; // <-- Добавили точную частоту
}

export function usePitchDetector() {
  const [note, setNote] = useState<NoteData | null>(null);
  const [isListening, setIsListening] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserNodeRef = useRef<AnalyserNode | null>(null);
  const mediaStreamSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const animationFrameRef = useRef<number>(0);

  const updatePitch = (
    analyserNode: AnalyserNode,
    detector: PitchDetector<Float32Array>,
    context: AudioContext
  ) => {
    const input = new Float32Array(detector.inputLength);
    analyserNode.getFloatTimeDomainData(input);
    const [pitch, clarity] = detector.findPitch(input, context.sampleRate);

    if (clarity > 0.95 && pitch > 0) {
      const noteData = getNoteData(pitch);
      setNote({ ...noteData, frequency: pitch }); // <-- Добавляем частоту в результат
    } else {
      setNote(null);
    }

    animationFrameRef.current = requestAnimationFrame(() =>
      updatePitch(analyserNode, detector, context)
    );
  };

  const startListening = async () => {
    if (isListening || audioContextRef.current) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const context = new AudioContext();
      audioContextRef.current = context;

      const analyserNode = context.createAnalyser();
      analyserNodeRef.current = analyserNode;

      const detector = PitchDetector.forFloat32Array(analyserNode.fftSize);

      const source = context.createMediaStreamSource(stream);
      mediaStreamSourceRef.current = source;
      source.connect(analyserNode);

      setIsListening(true);
      updatePitch(analyserNode, detector, context);
    } catch (err) {
      console.error("Ошибка доступа к микрофону:", err);
      alert(
        "Не удалось получить доступ к микрофону. Пожалуйста, проверьте разрешения в настройках браузера."
      );
    }
  };

  const stopListening = () => {
    if (!audioContextRef.current) return;

    cancelAnimationFrame(animationFrameRef.current);

    // Плавно останавливаем все источники звука
    const stream = mediaStreamSourceRef.current?.mediaStream;
    stream?.getTracks().forEach((track) => track.stop());

    audioContextRef.current.close().then(() => {
      audioContextRef.current = null;
      setIsListening(false);
      setNote(null);
    });
  };

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  return { note, isListening, startListening, stopListening };
}
