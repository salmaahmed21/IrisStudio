import React from "react";
import { useNavigate } from "react-router-dom";
import VersicolorImg from "../Versicolor.png";
import SetosaImg from "../Setosa.png";
import VirginicaImg from "../Virginica.png";

function Landing() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = React.useState(true);

  const handleClassifyClick = () => {
    navigate("/app");
  };

  const handleThemeToggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div
      className={`h-screen flex flex-col overflow-hidden w-full max-w-full transition-colors duration-300 antialiased selection:bg-primary selection:text-white ${!isDark ? "landing-light" : ""} ${
        isDark
          ? "bg-charcoal-gradient text-gray-100"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      <nav
        className={`w-full flex-shrink-0 py-4 px-6 flex justify-between items-center border-b backdrop-blur-md z-50 ${
          isDark
            ? "border-gray-700 bg-[#1f2937]/90"
            : "border-gray-200 bg-white/90"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="material-icons text-primary text-2xl">local_florist</span>
          <span className={`font-bold text-lg tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}>
            IrisStudio
          </span>
        </div>
        <div className="flex gap-2 items-center">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={handleThemeToggle}
            className={`p-2 rounded-full transition-colors focus:outline-none ${isDark ? "hover:bg-gray-700 text-gray-300" : "hover:bg-gray-200 text-gray-600"}`}
          >
            <span className="material-icons text-sm">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>
        </div>
      </nav>

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center py-4 px-4 md:px-6 relative overflow-hidden overflow-x-hidden">
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div
          className="max-w-4xl text-center space-y-2 opacity-0 animate-fade-in-up relative z-10"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-purple-900/40 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide uppercase shadow-sm">
            Version 2.0 • Accuracy 91.11%
          </div>
          <h1 className={`text-3xl md:text-5xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}>
            Iris Species{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-600">
              Classification
            </span>
          </h1>
          <p className={`text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-light tracking-wide ${isDark ? "text-gray-300" : "text-gray-600"}`}>
            A production-ready ML service using Logistic Regression to classify Iris flowers
            based on morphological measurements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-4 md:mt-6 w-full max-w-5xl px-2 relative z-10">
          <div
            className="group glass-card rounded-2xl p-4 shadow-xl hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="w-full min-h-[140px] bg-gray-800 rounded-2xl overflow-hidden mb-3 relative flex items-center justify-center shadow-inner ring-1 ring-white/5 p-2">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 z-10 pointer-events-none" />
              <img
                alt="Iris Versicolor"
                className="w-full h-full object-contain relative z-0 group-hover:scale-105 transition-transform duration-500"
                src={VersicolorImg}
              />
            </div>
            <div className="text-center">
              <h3 className={`text-base font-bold mb-1 group-hover:text-primary transition-colors ${isDark ? "text-white" : "text-gray-900"}`}>
                Iris Versicolor
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Characterized by medium-sized petals and distinctive color patterns.
              </p>
            </div>
          </div>

          <div
            className="group glass-card rounded-2xl p-4 shadow-xl hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="w-full min-h-[140px] bg-gray-800 rounded-2xl overflow-hidden mb-3 relative flex items-center justify-center shadow-inner ring-1 ring-white/5 p-2">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 z-10 pointer-events-none" />
              <img
                alt="Iris Setosa"
                className="w-full h-full object-contain relative z-0 group-hover:scale-105 transition-transform duration-500"
                src={SetosaImg}
              />
            </div>
            <div className="text-center">
              <h3 className={`text-base font-bold mb-1 group-hover:text-primary transition-colors ${isDark ? "text-white" : "text-gray-900"}`}>
                Iris Setosa
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Known for smaller petals and shorter sepals compared to others.
              </p>
            </div>
          </div>

          <div
            className="group glass-card rounded-2xl p-4 shadow-xl hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="w-full min-h-[140px] bg-gray-800 rounded-2xl overflow-hidden mb-3 relative flex items-center justify-center shadow-inner ring-1 ring-white/5 p-2">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 z-10 pointer-events-none" />
              <img
                alt="Iris Virginica"
                className="w-full h-full object-contain relative z-0 group-hover:scale-105 transition-transform duration-500"
                src={VirginicaImg}
              />
            </div>
            <div className="text-center">
              <h3 className={`text-base font-bold mb-1 group-hover:text-primary transition-colors ${isDark ? "text-white" : "text-gray-900"}`}>
                Iris Virginica
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                The largest of the three, with longer petals and sepals.
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-4 md:mt-6 text-center opacity-0 animate-fade-in-up relative z-10"
          style={{ animationDelay: "0.7s" }}
        >
          <button
            type="button"
            onClick={handleClassifyClick}
            className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-semibold text-base shadow-lg shadow-purple-900/50 hover:shadow-purple-700/50 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2 mx-auto ring-1 ring-white/10"
          >
            <span>Classify Now</span>
            <span className="material-icons text-lg">arrow_forward</span>
          </button>
          <p className="mt-3 text-xs text-gray-500 font-medium tracking-wide">
            Powered by Scikit-Learn • Trained on the UCI Machine Learning Repository
          </p>
        </div>
      </main>

      <footer className={`w-full flex-shrink-0 py-3 border-t text-center text-xs ${isDark ? "border-gray-800 bg-[#111827] text-gray-500" : "border-gray-200 bg-white text-gray-500"}`}>
        <p>© 2023 IrisStudio Project. Designed for sophistication.</p>
      </footer>
    </div>
  );
}

export default Landing;

