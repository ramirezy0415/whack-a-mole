import { useContext } from "react";
import GameContext from "../context/GameContext";
export default function Hole({ hasMole }) {
  const { hop } = useContext(GameContext);

  return <li className={`hole ${hasMole ? "mole" : ""}`} onClick={hop}></li>;
}
