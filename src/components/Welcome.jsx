import { useContext } from "react";
import GameContext from "../context/GameContext";

export default function Welcome() {
  const { start } = useContext(GameContext);
  return (
    <section className="welcome">
      <p>Welcome to Whack-A-Mole!</p>
      <p>Click on the mole to score points before the time runs out!</p>
      <button onClick={start}>Start Game</button>
    </section>
  );
}
