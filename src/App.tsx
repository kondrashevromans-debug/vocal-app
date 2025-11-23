import { useState } from "react";
import HomePage from "./pages/HomePage.tsx";
import TunerPage from "./pages/TunerPage/TunerPage";
import "./App.css"; // Подключаем новые стили

function App() {
  // 'page' - это переменная, которая хранит, какая страница сейчас активна
  const [page, setPage] = useState("home");

  // Функция для перехода на страницу тюнера
  const goToTuner = () => {
    setPage("tuner");
  };

  // Функция для возврата на главную страницу
  const goHome = () => {
    setPage("home");
  };

  return (
    <div className="app-container">
      {page === "home" && <HomePage onNavigateToTuner={goToTuner} />}
      {page === "tuner" && <TunerPage onNavigateBack={goHome} />}
    </div>
  );
}

export default App;
