import { useState } from 'react';

export default function Counter({ label = 'Counter' }: { label?: string }) {
  const [count, setCount] = useState(0);

  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg border border-neutral-200 bg-white">
      <span className="text-sm font-medium text-neutral-700">{label}:</span>
      <span className="text-lg font-bold text-primary-600 min-w-[2ch] text-center">{count}</span>
      <button
        onClick={() => setCount(count + 1)}
        className="px-2.5 py-1 text-sm font-medium rounded-md bg-primary-600 text-white hover:bg-primary-700 transition-colors"
      >
        +
      </button>
    </div>
  );
}
