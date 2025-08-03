import "./App.css";
import Lottery from "./Lottery";
import { sum } from "./helper";

export default function App() {
  let winCondition = (ticket) => {
    return ticket[0] === 0;
  };

  return (
    <div>
      <Lottery winCondition={winCondition} />
    </div>
  );
}
