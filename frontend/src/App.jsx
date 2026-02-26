import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SetosaImg from "../Setosa.png";
import VersicolorImg from "../Versicolor.png";
import VirginicaImg from "../Virginica.png";

const API_BASE_URL = "http://127.0.0.1:5000";

/* Iris dataset (UCI) typical value ranges in cm */
const SLIDER_CONFIG = {
  sepalLength: { min: 4.3, max: 7.9, step: 0.1 },
  sepalWidth: { min: 2.0, max: 4.4, step: 0.1 },
  petalLength: { min: 1.0, max: 6.9, step: 0.1 },
  petalWidth: { min: 0.1, max: 2.5, step: 0.1 },
};

function mapClassToLabel(predictionValue) {
  if (predictionValue === 0 || predictionValue === "0") return "Iris Setosa";
  if (predictionValue === 1 || predictionValue === "1") return "Iris Versicolour";
  if (predictionValue === 2 || predictionValue === "2") return "Iris Virginica";
  return String(predictionValue);
}

function getImageForRawValue(raw) {
  const r = Number(raw);
  if (r === 0) return SetosaImg;
  if (r === 1) return VersicolorImg;
  if (r === 2) return VirginicaImg;
  return SetosaImg;
}

function App() {
  const navigate = useNavigate();
  const [features, setFeatures] = useState({
    sepalLength: 6.0,
    sepalWidth: 3.0,
    petalLength: 4.0,
    petalWidth: 1.2,
  });
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : true
  );
  const [isLoading, setIsLoading] = useState(false);
  const [predictionError, setPredictionError] = useState("");
  const [history, setHistory] = useState([]);
  const [resultModal, setResultModal] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.body.classList.toggle("app-page-light", !isDark);
  }, [isDark]);

  const handleThemeToggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const handleSliderChange = (field) => (e) => {
    const value = parseFloat(e.target.value);
    setFeatures((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setPredictionError("");
    setResultModal(null);

    const featureArray = [
      features.sepalLength,
      features.sepalWidth,
      features.petalLength,
      features.petalWidth,
    ];

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature_array: featureArray }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      const values = Array.isArray(data.prediction) ? data.prediction : [data.prediction];
      const rawValue = values[0];
      const humanLabel = mapClassToLabel(rawValue);

      setResultModal({
        label: humanLabel,
        rawValue,
        image: getImageForRawValue(rawValue),
      });

      setHistory((prev) => [
        {
          id: Date.now(),
          label: humanLabel,
          rawValue,
          features: featureArray,
        },
        ...prev,
      ]);
    } catch (error) {
      console.error("Prediction error", error);
      setPredictionError(
        "We could not reach the prediction API. Make sure the Flask server is running on http://127.0.0.1:5000 and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`app-page ${!isDark ? "app-light" : ""}`}>
      <header className="app-header">
        <div className="brand">
          <span className="material-icons text-primary brand-icon">local_florist</span>
          <span className="brand-title">IrisStudio</span>
        </div>
        <div className="app-nav-actions">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="app-nav-btn"
            aria-label="Home"
          >
            <span className="material-icons">home</span>
            <span>Home</span>
          </button>
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={handleThemeToggle}
            className="app-nav-icon-btn"
          >
            <span className="material-icons">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>
        </div>
      </header>

      <div className="app-shell">
      <main className="card">
        <div className="input-measurements-card">
          <h2 className="input-measurements-title">Input Measurements</h2>
          <p className="input-measurements-subtitle">Enter dimensions in cm to classify</p>

          {["sepalLength", "sepalWidth", "petalLength", "petalWidth"].map((field) => {
            const labels = {
              sepalLength: "Sepal Length",
              sepalWidth: "Sepal Width",
              petalLength: "Petal Length",
              petalWidth: "Petal Width",
            };
            const label = labels[field];
            const cfg = SLIDER_CONFIG[field];
            const value = features[field];
            return (
              <div key={field} className="slider-row">
                <div className="slider-label-row">
                  <span className="slider-label">{label}</span>
                  <span className="slider-value-pill">{value.toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min={cfg.min}
                  max={cfg.max}
                  step={cfg.step}
                  value={value}
                  onChange={handleSliderChange(field)}
                  className="slider-input"
                />
                <div className="slider-range-labels">
                  <span>{cfg.min}</span>
                  <span>{cfg.max}</span>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            className="primary-btn classify-btn"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            <span className="material-icons">psychology</span>
            <span>{isLoading ? "Classifying…" : "Classify Flower"}</span>
          </button>

          {predictionError && (
            <div className="status-pill error-pill">
              <span className="status-dot error" />
              <span className="status-detail">{predictionError}</span>
            </div>
          )}

          <p className="inference-time">Average inference time: ~24ms</p>
        </div>
      </main>

      {resultModal && (
        <div className="modal-overlay" onClick={() => setResultModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setResultModal(null)}
              aria-label="Close"
            >
              <span className="material-icons">close</span>
            </button>
            <h3 className="modal-title">Classification result</h3>
            <div className="modal-image-wrap">
              <img src={resultModal.image} alt={resultModal.label} className="modal-image" />
            </div>
            <p className="modal-class">{resultModal.label}</p>
          </div>
        </div>
      )}

      <aside className="side-card">
        <div className="side-card-inner">
          <div className="history-header">
            <div>
              <div className="side-card-kicker">Session history</div>
              <div className="side-card-title">Previous searches</div>
            </div>
            {history.length > 0 && (
              <span className="history-count">{history.length}</span>
            )}
          </div>

          {history.length === 0 ? (
            <p className="history-empty">
              Once you classify a flower, it will appear here with its class and measurements.
            </p>
          ) : (
            <div className="history-list">
              {history.map((item) => (
                <div key={item.id} className="history-item">
                  <div className="history-avatar">
                    <img src={getImageForRawValue(item.rawValue)} alt={item.label} />
                  </div>
                  <div className="history-meta">
                    <div className="history-label">{item.label}</div>
                    <div className="history-measurements">
                      {`${item.features[0].toFixed(1)} / ${item.features[1].toFixed(1)} / ${item.features[2].toFixed(1)} / ${item.features[3].toFixed(1)} cm`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
      </div>
    </div>
  );
}

export default App;

