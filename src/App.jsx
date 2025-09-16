import { useContext } from "react";
import GameContext from "./context/GameContext";
import ScorePanel from "./components/ScorePanel";
import Welcome from "./components/Welcome";
import HoleGrid from "./components/HoleGrid";

export default function App() {
  const { playing } = useContext(GameContext);
  return (
    <>
      <header>
        <h1>Whack-A-Mole</h1>
      </header>
      <main>
        {playing ? (
          <>
            <ScorePanel /> <HoleGrid />
          </>
        ) : (
          <Welcome />
        )}
      </main>
    </>
  );
}
