"use client";

import { useEffect, useRef, useState } from "react";

interface FlipUnitProps {
  current: string;
}

export default function FlipUnit({ current }: FlipUnitProps) {
  const prevRef = useRef(current);
  const [animating, setAnimating] = useState(false);
  const [prev, setPrev] = useState(current);

  useEffect(() => {
    if (current !== prevRef.current) {
      setPrev(prevRef.current);
      setAnimating(true);
      prevRef.current = current;
      const timer = setTimeout(() => setAnimating(false), 600);
      return () => clearTimeout(timer);
    }
  }, [current]);

  return (
    <div className="flip-unit-container">
      {/* Static upper — always shows current value */}
      <div className="flip-half upper">{current}</div>
      {/* Static lower — always shows current value */}
      <div className="flip-half lower">{current}</div>

      {/* Animated overlays during flip */}
      {animating && (
        <>
          {/* Old value top half flips down */}
          <div className="flip-half flip-upper" key={`u-${current}`}>
            {prev}
          </div>
          {/* New value bottom half flips up */}
          <div className="flip-half flip-lower" key={`l-${current}`}>
            {current}
          </div>
        </>
      )}
    </div>
  );
}
