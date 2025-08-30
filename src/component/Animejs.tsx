import { createTimer } from "animejs";
import { useRef } from "react";
const duration = 300;

function easeOutExpo(x: number): number {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}
const getRatio = (
  current: number,
  max: number,
  tweenFn?: (t: number) => number
) => {
  if (tweenFn) return tweenFn(current / max);
  return current / max;
};

export const Animejs = () => {
  const ref = useRef<HTMLDivElement>(null);

  const timer = useRef(
    createTimer({
      duration: duration,
      loop: false,
      autoplay: false,
      onUpdate: (self) => {
        const progress = getRatio(self.iterationCurrentTime, duration, (t) =>
          easeOutExpo(t)
        );

        requestAnimationFrame(() => {
          if (ref.current) {
            ref.current.style.translate = `${progress * 200}px 0`;
          }
        });
      },
    })
  );

  return (
    <div>
      animejs
      <div className="border-2 border-red-500 w-[236px]">
        <div ref={ref} className="w-8 h-8 bg-red-50"></div>
      </div>
      <button
        onClick={() => {
          if (timer.current.reversed || !timer.current.began) {
            timer.current.play();
          } else {
            timer.current.reverse();
          }
        }}
        className="w-8 h-8 bg-white text-black"
      >
        Go
      </button>
    </div>
  );
};
