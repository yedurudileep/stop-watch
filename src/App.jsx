import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
  });

  const intervalRef = useRef(null);
  const isRunning = useRef(false);

  const startTimer = () => {
    if (!isRunning.current) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          let { hours, minutes, seconds, milliseconds } = prev;

          milliseconds += 10;

          if (milliseconds >= 1000) {
            milliseconds = 0;
            seconds++;

            if (seconds >= 60) {
              seconds = 0;
              minutes++;

              if (minutes >= 60) {
                minutes = 0;
                hours++;
              }
            }
          }

          return {
            hours,
            minutes,
            seconds,
            milliseconds,
          };
        });
      }, 10);

      isRunning.current = true;
    }
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    isRunning.current = false;
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);

    setTime({
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });

    isRunning.current = false;
  };

  const format = (num) =>
    num < 10 ? `0${num}` : num;

  const formatMs = (num) => {
    if (num < 10) return `00${num}`;
    if (num < 100) return `0${num}`;
    return num;
  };

  return (
    <div className="app">
      <div className="stopwatch-card">

        <h1 className="title">⏱ Stopwatch</h1>

        <div className="time-display">
          {format(time.hours)}:
          {format(time.minutes)}:
          {format(time.seconds)}:
          {formatMs(time.milliseconds)}
        </div>

        <div className="button-group">
          <button className="start-btn" onClick={startTimer}>
            Start
          </button>

          <button className="pause-btn" onClick={pauseTimer}>
            Pause
          </button>

          <button className="reset-btn" onClick={resetTimer}>
            Reset
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;