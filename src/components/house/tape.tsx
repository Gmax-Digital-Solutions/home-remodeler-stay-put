"use client";

/** One line you can tape down. Pressed means it's kept. */
export function Tape({
  children,
  on,
  onClick,
}: {
  children: React.ReactNode;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className="tape">
      {children}
    </button>
  );
}
