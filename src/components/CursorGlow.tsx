import { useRef } from 'react';
import { useCursorGlow } from '../hooks/useCursorGlow';

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  useCursorGlow(glowRef);

  return <div className="cursor-glow" ref={glowRef} />;
}
