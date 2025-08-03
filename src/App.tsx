import { useState } from "react";
import "./App.scss";
import { ProgressBar } from "./components";

function App() {
    const [progress, setProgress] = useState(0);
    const [loading, setLoading] = useState(false);

    const startFakeUpload = () => {
        if (loading) return;
        setLoading(true);
        setProgress(0);

        const interval = setInterval(() => {
            setProgress((prev) => {
                const next = prev + Math.random() * 10;
                if (next >= 100) {
                    clearInterval(interval);
                    setLoading(false);
                    return 100;
                }
                return next;
            });
        }, 200);
    };

    return (
        <div className="app">
            <button
                onClick={startFakeUpload}
                disabled={loading}
                className="app__btn"
            >
                {loading ? "Загрузка..." : "Начать загрузку"}
            </button>
            <ProgressBar progress={Math.round(progress)} label="Загрузка..." />
        </div>
    );
}

export default App;
