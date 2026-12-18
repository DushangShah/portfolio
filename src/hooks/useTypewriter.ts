import { useEffect, useState } from 'react';

interface TypewriterOptions {
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

/** Types out each string in `words`, pauses, deletes it, then moves to the next — looping forever. */
export function useTypewriter(words: string[], options: TypewriterOptions = {}): string {
  const { typingSpeed = 70, deletingSpeed = 40, pauseDuration = 1600 } = options;

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');

  useEffect(() => {
    if (words.length === 0) return;
    const currentWord = words[wordIndex % words.length];

    if (phase === 'typing') {
      if (text.length < currentWord.length) {
        const id = setTimeout(() => setText(currentWord.slice(0, text.length + 1)), typingSpeed);
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase('pausing'), pauseDuration);
      return () => clearTimeout(id);
    }

    if (phase === 'pausing') {
      const id = setTimeout(() => setPhase('deleting'), pauseDuration);
      return () => clearTimeout(id);
    }

    // deleting
    if (text.length > 0) {
      const id = setTimeout(() => setText(currentWord.slice(0, text.length - 1)), deletingSpeed);
      return () => clearTimeout(id);
    }
    setPhase('typing');
    setWordIndex((i) => (i + 1) % words.length);
  }, [text, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return text;
}
