import { Star } from 'lucide-react';

export function StarRating({ rate = 0, size = 16 }) {
  // a percentage from ( 0 to 1 ) * 100
  const percent = Math.min(Math.max(rate / 5, 0), 1) * 100;

  return (
    <div className="flex items-center gap-2">
      <div className="relative inline-flex">
        <div className="flex gap-0.5 text-gray-300">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
          ))}
        </div>

        <div
          className="absolute inset-0 flex gap-0.5 overflow-hidden text-yellow-400 "
          style={{ width: `${percent}%` }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={size}
              fill="currentColor"
              strokeWidth={0}
              className="shrink-0"
            />
          ))}
        </div>
      </div>

      <span className="text-sm text-gray-600">
        <span className="font-bold">{rate.toFixed(1)}</span>/5
      </span>
    </div>
  );
}
