// src/pages/TunerPage/components/LoadingIndicator/index.tsx
import "./styles.css";

type Props = {
  text?: string;
};

export const LoadingIndicator = ({ text = "Загрузка..." }: Props) => {
  return (
    <div className="loading-indicator">
      <div className="loading-spinner"></div>
      {text}
    </div>
  );
};
