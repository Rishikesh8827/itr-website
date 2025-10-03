import React, { useEffect, useRef, useState } from "react";

export default function CustomPointer() {
  const [dotPos, setDotPos] = useState({ x: 0, y: 0 }); // dot snaps
  const circleRef = useRef({ x: 0, y: 0 });
  const [circlePos, setCirclePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveHandler = (e) => {
      setDotPos({ x: e.clientX, y: e.clientY });
      circleRef.current.targetX = e.clientX;
      circleRef.current.targetY = e.clientY;
    };

    window.addEventListener("mousemove", moveHandler);

    // animate circle trailing
    let raf;
    const animate = () => {
      const c = circleRef.current;
      if (c.targetX !== undefined) {
        c.x += (c.targetX - c.x) * 0.12; // smoothness
        c.y += (c.targetY - c.y) * 0.12;
        setCirclePos({ x: c.x, y: c.y });
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", moveHandler);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Trailing circle */}
      <div
        style={{
          position: "fixed",
          left: circlePos.x,
          top: circlePos.y,
          width: "36px",
          height: "36px",
          border: "1.8px solid #c679e3", // lighter border
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 100001,
        }}
      ></div>

      {/* Dot (lighter + smaller) */}
      <div
        style={{
          position: "fixed",
          left: dotPos.x,
          top: dotPos.y,
          width: "8px",
          height: "8px",
          background: "#44ce6f", // softer dark gray
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 10000,
        }}
      ></div>
    </>
  );
}
