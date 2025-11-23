import { useState } from "react";
import { preloadAudioSamples } from "../services/audioCache.ts";
import "./HomePage.css";

type HomePageProps = {
  onNavigateToTuner: () => void;
};

function HomePage({ onNavigateToTuner }: HomePageProps) {
  const [interactionDone, setInteractionDone] = useState(false);

  // Эта функция будет вызвана один раз при первом касании экрана
  const handleFirstInteraction = () => {
    if (!interactionDone) {
      preloadAudioSamples();
      setInteractionDone(true);
    }
  };

  return (
    // Добавляем обработчик onClick ко всему контейнеру
    <div className="home-page" onClick={handleFirstInteraction}>
      <header className="home-header">
        <h1>Голос на 360°</h1>
        <p>Школа вокала Мари Синоверской</p>
      </header>
      <main className="home-main">
        <button className="menu-item" disabled>
          <span>✨ Упражнения</span>
          <span className="info-icon">i</span>
        </button>
        <button className="menu-item" disabled>
          <span>🏅 Мои достижения</span>
          <span className="info-icon">i</span>
        </button>
        <button className="menu-item" onClick={onNavigateToTuner}>
          <span>🛠️ Проверка на попадание в ноты</span>
          <span className="info-icon">i</span>
        </button>
        <button className="menu-item" disabled>
          <span>🎤 Вокальный тренажер</span>
          <span className="info-icon">i</span>
        </button>
        <button className="menu-item" disabled>
          <span>🫁 Тренажер на дыхание</span>
          <span className="info-icon">i</span>
        </button>
      </main>
    </div>
  );
}

export default HomePage;
