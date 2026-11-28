import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypewriterQuotesProps {
  quotes: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseAfterTyping?: number;
  pauseAfterDeleting?: number;
  className?: string;
}

const TypewriterQuotes: React.FC<TypewriterQuotesProps> = ({
  quotes,
  typingSpeed = 120,
  deletingSpeed = 80,
  pauseAfterTyping = 4400,
  pauseAfterDeleting = 450,
  className = '',
}) => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const safeQuotes = quotes.length > 0 ? quotes : [''];
  const currentChars = Array.from(safeQuotes[quoteIndex % safeQuotes.length]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (charCount < currentChars.length) {
        timeoutId = setTimeout(() => {
          setCharCount((prev) => prev + 1);
        }, typingSpeed);
      } else {
        timeoutId = setTimeout(() => {
          setIsDeleting(true);
        }, pauseAfterTyping);
      }
    } else {
      if (charCount > 0) {
        timeoutId = setTimeout(() => {
          setCharCount((prev) => prev - 1);
        }, deletingSpeed);
      } else {
        timeoutId = setTimeout(() => {
          setIsDeleting(false);
          setQuoteIndex((prev) => (prev + 1) % safeQuotes.length);
        }, pauseAfterDeleting);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [
    charCount,
    isDeleting,
    quoteIndex,
    currentChars.length,
    safeQuotes.length,
    typingSpeed,
    deletingSpeed,
    pauseAfterTyping,
    pauseAfterDeleting,
  ]);

  const visibleText = currentChars.slice(0, charCount).join('');

  return (
    <div
      className={`w-full flex items-center justify-center text-center min-h-[1.75rem] ${className}`}
      aria-live="polite"
    >
      <span className="inline-flex items-center justify-center">
        <span className="whitespace-pre-wrap">{visibleText}</span>
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            times: [0, 0.49, 0.5, 1],
            ease: 'linear',
          }}
          className="inline-block w-[2px] h-[1.1em] bg-[#a78bfa] ml-0.5 rounded-full shadow-[0_0_8px_rgba(167,139,250,0.8)]"
        />
      </span>
    </div>
  );
};

export default TypewriterQuotes;
