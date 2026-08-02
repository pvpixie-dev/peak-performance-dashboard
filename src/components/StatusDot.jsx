const STYLES = {
  green: { dot: 'bg-emerald-500', ring: 'ring-emerald-200', text: 'text-emerald-700', bg: 'bg-emerald-50', label: 'On track' },
  amber: { dot: 'bg-amber-500', ring: 'ring-amber-200', text: 'text-amber-700', bg: 'bg-amber-50', label: 'Watch' },
  red: { dot: 'bg-red-500', ring: 'ring-red-200', text: 'text-red-700', bg: 'bg-red-50', label: 'Needs attention' },
};

export function StatusDot({ status, pulse = false }) {
  const s = STYLES[status] ?? STYLES.green;
  return (
    <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.dot}`}>
      {pulse && (
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${s.dot} opacity-75`} />
      )}
    </span>
  );
}

export function StatusBadge({ status, label }) {
  const s = STYLES[status] ?? STYLES.green;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${s.bg} ${s.text}`}>
      <StatusDot status={status} />
      {label ?? s.label}
    </span>
  );
}

export default STYLES;
