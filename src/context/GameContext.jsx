import { createContext, useEffect, useRef, useState } from "react";

const NUM_HOLES = 9;
const TIME_LIMIT = 10;

const GameContext = createContext();

export function GameProvider({ children }) {
  const [holes, setHoles] = useState();
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(TIME_LIMIT);
  const [playing, setPlaying] = useState(false);
  const timer = useRef();

  useEffect(() => {
    if (time <= 0 && playing) {
      stop();
    }
  }, [time, playing]);

  const start = () => {
    setScore(0);
    setPlaying(true);
    setHoles(makeHoles());

    timer.current = setInterval(
      () => setTime((prevTime) => prevTime - 1),
      1000
    );
  };

  // When the user ends the time
  const stop = () => {
    setPlaying(false);
    clearInterval(timer.current);
    setTime(TIME_LIMIT);
  };

  const hop = () => {
    setScore((prevScore) => prevScore + 1);
    setHoles(makeHoles(holes));
  };

  const value = {
    holes,
    score,
    time,
    timeLimit: TIME_LIMIT,
    playing,
    start,
    stop,
    hop,
  };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

function makeHoles(prev = []) {
  const newFields = Array(NUM_HOLES).fill(false);
  let mole = Math.floor(Math.random() * NUM_HOLES);
  while (prev[mole]) {
    mole = Math.floor(Math.random() * NUM_HOLES);
  }
  newFields[mole] = true;
  return newFields;
}

export default GameContext;
