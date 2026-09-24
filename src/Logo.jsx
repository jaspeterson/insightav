// An eye ("insight") whose pupil is a play button (audio/visual).
export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#1d4ed8" />
      <path d="M6 24 Q24 6 42 24 Q24 42 6 24 Z" fill="#fff" />
      <circle cx="24" cy="24" r="8.5" fill="#fb7185" />
      <path d="M21.5 19.8 L29 24 L21.5 28.2 Z" fill="#fff" />
    </svg>
  )
}
