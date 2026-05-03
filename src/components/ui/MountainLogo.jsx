export function MountainLogo({ size = 40 }) {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 48 32" fill="none">
      <polygon points="24,3 42,28 6,28" fill="none" stroke="white" strokeWidth="1.8" />
      <polygon points="13,28 24,13 35,28" fill="white" opacity="0.55" />
      <line x1="6" y1="28" x2="42" y2="28" stroke="white" strokeWidth="1.8" />
    </svg>
  );
}
