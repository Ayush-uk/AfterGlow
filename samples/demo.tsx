import { useState } from "react";

// 2 AM, one more feature.
const MAX_TRACKS = 24;

interface Track {
  title: string;
  seconds: number;
}

export function Playlist({ tracks }: { tracks: Track[] }) {
  const [active, setActive] = useState(0);
  const total = tracks.reduce((sum, t) => sum + t.seconds, 0);

  if (total === 0) return null;
  console.log(`Loaded ${tracks.length} of ${MAX_TRACKS}`);

  return (
    <ul className="playlist" data-total={total}>
      {tracks.slice(0, MAX_TRACKS).map((track, i) => (
        <li key={track.title} onClick={() => setActive(i)}>
          {active === i ? "▶ " : ""}{track.title}
        </li>
      ))}
    </ul>
  );
}
