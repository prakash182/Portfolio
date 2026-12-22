import React from "react";
import { siReact, siTypescript, siJavascript, siNodedotjs } from "simple-icons";
export default function Art() {
  return (
    <div className="portrait">
      <div className="orbit" aria-hidden="true" />
      <img
        src="./prakash.png"
        alt="Prakash Prajapat"
        width="460"
        height="460"
        fetchPriority="high"
      />
      {[siReact, siTypescript, siJavascript, siNodedotjs].map(
        ({ title, path }, index) => (
          <span
            key={title}
            className="tech"
            style={{ animationDelay: -index * 1.2 + "s" }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path
                fill={["#61dafb", "#428fee", "#ffdd37", "#78cf59"][index]}
                d={path}
              />
            </svg>
          </span>
        ),
      )}
    </div>
  );
}
