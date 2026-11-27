import type { Metric as MetricType } from "@/content/projects";

export function MetricStat({ value, label }: MetricType) {
  return (
    <div className="border-t border-line-strong pt-4">
      <p className="font-display text-3xl font-extrabold leading-none tracking-tight text-ink sm:text-4xl">
        {value}
      </p>
      <p className="mt-2 text-sm leading-snug text-muted">{label}</p>
    </div>
  );
}
