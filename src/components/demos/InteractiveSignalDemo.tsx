import { useMemo, useState } from 'react';

export function InteractiveSignalDemo() {
  const [frequency, setFrequency] = useState(2);
  const [sampleRate, setSampleRate] = useState(12);

  const width = 560;
  const height = 180;
  const padX = 16;
  const midY = height / 2;
  const amp = 62;

  const continuousPath = useMemo(() => {
    const steps = 200;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps;
      const x = padX + t * (width - padX * 2);
      const y = midY - Math.sin(2 * Math.PI * frequency * t) * amp;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
  }, [frequency]);

  const samples = useMemo(() => {
    return Array.from({ length: sampleRate + 1 }, (_, i) => {
      const t = i / sampleRate;
      const x = padX + t * (width - padX * 2);
      const y = midY - Math.sin(2 * Math.PI * frequency * t) * amp;
      return { x, y };
    });
  }, [frequency, sampleRate]);

  const sampledPath = samples
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const nyquistSatisfied = sampleRate >= frequency * 2;

  return (
    <div className="not-prose my-8 rounded-xl bg-zinc-100/80 p-5 dark:bg-zinc-900/80">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Interactive Island · Nyquist Sampling Demo
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-xs ${
            nyquistSatisfied
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
              : 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
          }`}
        >
          {nyquistSatisfied ? 'Above Nyquist' : 'Aliasing (< 2f)'}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible rounded-lg bg-white/80 dark:bg-zinc-950/70"
        role="img"
        aria-label="Interactive sine wave and discrete sampling plot"
      >
        <line
          x1={padX}
          y1={midY}
          x2={width - padX}
          y2={midY}
          className="stroke-zinc-200 dark:stroke-zinc-800"
          strokeWidth="1"
        />
        <path
          d={continuousPath}
          fill="none"
          className="stroke-zinc-300 dark:stroke-zinc-700"
          strokeWidth="2"
        />
        <path
          d={sampledPath}
          fill="none"
          className="stroke-indigo-500 dark:stroke-indigo-400"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        {samples.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r="3.5"
            className="fill-indigo-600 dark:fill-indigo-400"
          />
        ))}
      </svg>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <div className="flex justify-between font-mono">
            <span>Signal Frequency (f)</span>
            <span className="text-zinc-900 dark:text-zinc-100">{frequency} Hz</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            step={1}
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="accent-indigo-600 dark:accent-indigo-400"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <div className="flex justify-between font-mono">
            <span>Sample Rate (fs)</span>
            <span className="text-zinc-900 dark:text-zinc-100">{sampleRate} Hz</span>
          </div>
          <input
            type="range"
            min={3}
            max={32}
            step={1}
            value={sampleRate}
            onChange={(e) => setSampleRate(Number(e.target.value))}
            className="accent-indigo-600 dark:accent-indigo-400"
          />
        </label>
      </div>
    </div>
  );
}
