// A square-cut arrow: straight shaft, right-angled head, no rounded ends.
const paths = {
  ne: "M3.5 12.5 12.5 3.5M5 3.5h7.5V11",
  e: "M2 8h12M9 3l5 5-5 5",
  w: "M14 8H2M7 3 2 8l5 5",
};

export function Arrow({ dir = "ne", className }: { dir?: keyof typeof paths; className?: string }) {
  return (
    <svg
      className={className ? `arrow ${className}` : "arrow"}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d={paths[dir]} />
    </svg>
  );
}
