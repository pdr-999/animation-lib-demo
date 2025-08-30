import { Animejs } from "./component/Animejs";
import { Gsap } from "./component/Gsap";
import { Popmotion } from "./component/Popmotion";
import "./index.css";

export function App() {
  return (
    <div className="max-w-7xl mx-auto p-8 text-center relative z-10 grid grid-cols-1 gap-8">
      <Animejs />

      {/* WINNER */}
      <Popmotion />

      <Popmotion />

      <Gsap />
    </div>
  );
}

export default App;
