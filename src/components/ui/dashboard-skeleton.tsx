interface Props {
  className?: string;
}

export function DashboardSkeleton({
  className = "",
}: Props) {
  return (
    <div
      className={`
        animate-pulse rounded-3xl
        bg-white/5 border border-white/5
        ${className}
      `}
    />
  );
}