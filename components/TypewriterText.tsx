"use client";

import { useEffect, useMemo, useState } from "react";

type TypewriterTextProps = {
  phrases: string[];
};

export function TypewriterText({ phrases }: TypewriterTextProps) {
  const safePhrases = useMemo(
    () => (phrases.length > 0 ? phrases : ["precision_enabled"]),
    [phrases],
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = safePhrases[phraseIndex];

    let delay = 100;
    if (isDeleting) {
      delay = 45;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1400;
    } else if (isDeleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setCharIndex((prev) => prev + 1);
        return;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
        return;
      }

      if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % safePhrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex, safePhrases]);

  return <span>{safePhrases[phraseIndex].slice(0, charIndex)}</span>;
}
