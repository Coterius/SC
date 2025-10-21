import './App.css'
import { useState } from "react";
import getResultText from "./Information"; // імпортуємо функцію з іншого файлу

function App() {
    const [year, setYear] = useState<number | "">("");
    const [result, setResult] = useState("");

    const handleCheck = () => {
        if (year === "") {
            setResult("Будь ласка, введіть рік.");
            return;
        }
        const text = getResultText(year); // викликаємо логіку з іншого файлу
        setResult(text);
    };

    const handleClear = () => {
        setYear("");
        setResult("");
    };

    return (
        <div className="page">
            <section className="card">
                <h1 className="card__title">Перевірка: наскільки застаріла інформація</h1>
                <p className="card__desc">
                    Введіть рік випуску зі школи — і дізнаєтесь що з вашої шкільної програми вже не актуально.
                </p>

                <form className="form" onSubmit={(e) => e.preventDefault()} aria-labelledby="card-title">
                    <label htmlFor="yearInput" className="visually-hidden">Рік випуску</label>
                    <input
                        id="yearInput"
                        className="form__input"
                        type="number"
                        inputMode="numeric"
                        placeholder="Введіть рік (напр. 2015)"
                        min="1990"
                        max="2025"
                        value={year}
                        onChange={(e) => setYear(Number(e.target.value))}
                    />

                    <div className="form__actions">
                        <button id="checkBtn" className="btn" type="button" onClick={handleCheck}>
                            Перевірити
                        </button>
                        <button id="clearBtn" className="btn btn--ghost" type="button" onClick={handleClear}>
                            Очистити
                        </button>
                    </div>

                    <div id="result" className="result" aria-live="polite">
                        {result}
                    </div>
                </form>
            </section>

            <footer className="footer">
                © Розробник сайту — Андрій Семида <br/>
                але якщо в інформації є помилки то претензії до чату GPT
            </footer>
        </div>
    );
}

export default App;
