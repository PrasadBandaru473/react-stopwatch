import { useEffect, useRef, useState } from "react";

const App = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  let startedTimeRef = useRef(0);
  useEffect(() => {
    let intervalid;

    if (isRunning) {
      intervalid = setInterval(
        () => setElapsedTime(Date.now() - startedTimeRef.current),
        10
      );
    }

    return () => clearInterval(intervalid);
  }, [isRunning, startedTimeRef]);

  function startTimer() {
    setIsRunning(true);
    startedTimeRef.current = Date.now() - elapsedTime;
  }

  function stopTimer() {
    setIsRunning(false);
  }

  function resetTimer() {
    setElapsedTime(0);
    setIsRunning(false);
  }

  function formatTimer() {
    let miliSeconds = Math.floor((elapsedTime % 1000) / 10);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    return `${addZeros(minutes)}:${addZeros(seconds)}:${addZeros(miliSeconds)}`;
  }

  function addZeros(time) {
    if (time < 10) {
      return "0" + time;
    }
    return time;
  }
  return (
    <>
      <h1>Stopwatch</h1>
      <h2 className="timer">{formatTimer()}</h2>
      <div className="buttons-div">
        <button className="start" onClick={startTimer} disabled={isRunning}>
          START
        </button>
        <button className="stop" onClick={stopTimer} disabled={!isRunning}>
          STOP
        </button>
        <button className="reset" onClick={resetTimer} disabled={!isRunning}>
          RESET
        </button>
      </div>
    </>
  );
};

export default App;
