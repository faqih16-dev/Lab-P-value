import { motion, useReducedMotion } from 'motion/react';

/** Gaya React Bits "BlurText": kata muncul satu per satu dari blur. */
export default function BlurText({ text, as: Tag = 'p', delay = 60, className = '' }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  return (
    <Tag className={`flex flex-wrap ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="mr-[0.25em] inline-block"
          initial={reduce ? false : { filter: 'blur(10px)', opacity: 0, y: -24 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: (i * delay) / 1000, ease: 'easeOut' }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
