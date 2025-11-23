import { generatePianoKeys, noteToFileName } from "../utils/pianoUtils.ts";

const CACHE_NAME = "vocal-app-audio-cache-v1";
let isPreloading = false;
let isPreloaded = false;

// Функция для загрузки всех сэмплов
export const preloadAudioSamples = async () => {
  if (isPreloading || isPreloaded) {
    console.log("Кэширование уже запущено или завершено.");
    return;
  }
  isPreloading = true;
  console.log("Начинаем кэширование аудио сэмплов...");

  try {
    const pianoKeys = generatePianoKeys();
    const urlsToCache = pianoKeys.map(
      (key) => `/samples/${noteToFileName(key.note)}`
    );

    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(urlsToCache);

    isPreloaded = true;
    console.log("Все аудио сэмплы успешно закэшированы!");
  } catch (error) {
    console.error("Ошибка при кэшировании аудио:", error);
  } finally {
    isPreloading = false;
  }
};
