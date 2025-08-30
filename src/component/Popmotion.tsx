import { animate } from "popmotion";
import { useRef } from "react";

export const Popmotion = () => {
  const divRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const reversedRef = useRef(false);

  const toggle = () => {
    if (!divRef.current) return;

    animate({
      type: "spring",
      from: progressRef.current,
      to: reversedRef.current ? 0 : 200,
      damping: 20,
      mass: 1,
      stiffness: 150,
      onUpdate(latest) {
        progressRef.current = latest;
        divRef.current!.style.translate = `${latest}px 0`;
      },
    });

    reversedRef.current = !reversedRef.current;
  };

  return (
    <div>
      {"popmotion"}
      <div className="border-2 border-red-500 w-[236px]">
        <div ref={divRef} className="w-8 h-8 bg-red-50"></div>
      </div>
      <button
        onClick={() => {
          toggle();
        }}
        className="w-8 h-8 bg-white text-black"
      >
        Go
      </button>
    </div>
  );
};
