"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
export function RoomControls() {
  const [edges, setEdges] = useState([true, false]);
  useEffect(() => {
    const rail = document.getElementById("rooms")!;
    function update() {
      const start = rail.scrollLeft < 2;
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      setEdges((prev) =>
        prev[0] === start && prev[1] === end ? prev : [start, end],
      );
    }
    rail.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, []);
  function move(direction: number) {
    const rail = document.getElementById("rooms")!;
    if (rail.children.length < 2) return;
    rail.scrollBy({
      left:
        direction *
        (rail.children[1].getBoundingClientRect().left -
          rail.children[0].getBoundingClientRect().left),
    });
  }
  return (
    <div className="controls">
      {[ArrowLeft, ArrowRight].map((Icon, i) => (
        <button
          key={i}
          aria-label={i ? "Next room" : "Previous room"}
          aria-controls="rooms"
          disabled={edges[i]}
          onClick={() => move(i ? 1 : -1)}
        >
          <Icon size={19} />
        </button>
      ))}
    </div>
  );
}
