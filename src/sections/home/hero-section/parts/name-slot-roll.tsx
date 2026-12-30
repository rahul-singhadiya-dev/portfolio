"use client";

import { useState, type CSSProperties } from "react";

type NameSlotRollProps = {
  fullName: string;
};

export function NameSlotRoll({ fullName }: NameSlotRollProps) {
  const [rolled, setRolled] = useState(false);
  const words = fullName.trim().split(/\s+/).filter(Boolean);
  let charCounter = 0;

  return (
    <h1
      aria-label={fullName}
      data-rolled={rolled ? "true" : "false"}
      onClick={() => setRolled((current) => !current)}
      className="name-slot-trigger cursor-pointer font-display text-[clamp(2.4375rem,6vw+0.8rem,3.8125rem)] leading-[1.05] font-bold tracking-[-0.025em] text-text-primary select-text"
    >
      {words.map((word, wordIndex) => {
        const isSurname = words.length > 1 && wordIndex === words.length - 1;
        if (!isSurname) {
          return (
            <span
              key={`${word}-${wordIndex}`}
              className="block whitespace-nowrap"
              aria-hidden="true"
            >
              {word}
            </span>
          );
        }

        return (
          <span
            key={`${word}-${wordIndex}`}
            className="block whitespace-nowrap"
            aria-hidden="true"
          >
            {Array.from(word).map((char, indexInWord) => {
              const delayIndex = charCounter++;
              return (
                <span
                  key={`${wordIndex}-${indexInWord}-${char}`}
                  className="slot-char"
                  style={{ height: "1.05em" }}
                >
                  <span
                    className="slot-char-track"
                    style={{ "--char-index": delayIndex } as CSSProperties}
                  >
                    <span>{char}</span>
                    <span>{char}</span>
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
