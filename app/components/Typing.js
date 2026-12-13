"use client";

import { useEffect, useState } from "react";

const words = ["web apps.", "AI tools.", "clean designs."];

export default function Typing() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = !deleting && length === words[index].length;
    const timer = setTimeout(() => {
      if (full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else setLength(length + (deleting ? -1 : 1));
    }, full ? 1500 : 90);
    return () => clearTimeout(timer);
  }, [index, length, deleting]);

  return (
    <p className="mt-6 text-2xl">
      I build <span className="text-sand">{words[index].slice(0, length)}|</span>
    </p>
  );
}