/** Gaya React Bits "ShinyText": kilau berjalan di atas teks. */
export default function ShinyText({ text, speed = 3, className = '' }) {
  return (
    <span
      className={`inline-block animate-shine bg-clip-text text-transparent motion-reduce:animate-none ${className}`}
      style={{
        backgroundImage: 'linear-gradient(110deg, #D1495B 40%, #F6B4BC 50%, #D1495B 60%)',
        backgroundSize: '200% 100%',
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
}
