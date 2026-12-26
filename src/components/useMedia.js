import { useEffect, useState } from 'react';

// True while the media query matches, and updates when the window is resized.
export default function useMedia(query) {
  const [matches, setMatches] = useState(() => Boolean(window.matchMedia?.(query)?.matches));

  useEffect(() => {
    const list = window.matchMedia?.(query);
    if (!list) return undefined;
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);

  return matches;
}
