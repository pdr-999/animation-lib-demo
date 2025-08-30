import gsap from "gsap";
import { useRef } from "react";

const toggleAnimated = () => {
  let tween;

  // if(tween)tween.kill()
  let style = { x: 0 };
  tween = gsap.to(style, {
    x: 200,
    duration: 1,
    ease: "elastic.out(1, 2)",
    onUpdate: () => {},
    paused: true,
  });
};
export const Gsap = () => {
  const ref = useRef<HTMLDivElement>(null);

  const isClosed = useRef(true);

  const anim = useRef().current;
  return (
    <div>
      {"gsap"}
      <div className="border-2 border-red-500 w-[236px]">
        <div ref={ref} className="w-8 h-8 bg-red-50"></div>
      </div>
      <button
        onClick={() => {
          if (anim.reversed() || anim.paused()) {
            anim.play();
          } else {
            anim.reverse();
          }
        }}
        className="w-8 h-8 bg-white text-black"
      >
        Go
      </button>
    </div>
  );
};
