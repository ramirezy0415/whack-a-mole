import { useContext } from "react";
import GameContext from "../context/GameContext";
import Hole from "./hole";

export default function HoleField() {
  const { holes } = useContext(GameContext);
  console.log(holes);
  return (
    <ul className="field">
      {holes.map((hasMole, index) => (
        <Hole key={index} hasMole={hasMole} />
      ))}
    </ul>
  );
}
