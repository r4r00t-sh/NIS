"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function FrameHole() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(<div className="frame-hole" aria-hidden="true" />, document.body);
}
