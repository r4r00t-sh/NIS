"use client";

import { useState } from "react";

export function ReadMore({
  children,
  more,
}: {
  children: React.ReactNode;
  more: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {children}
      <div className="md:hidden">
        {open ? <div className="mt-3">{more}</div> : null}
        <button
          type="button"
          className="mt-3 min-h-11 text-left text-[15px] font-semibold text-pine-700 underline underline-offset-4"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Show less" : "Read more"}
        </button>
      </div>
      <div className="mt-3 hidden md:block">{more}</div>
    </div>
  );
}
