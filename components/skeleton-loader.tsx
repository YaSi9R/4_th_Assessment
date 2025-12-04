export function SkeletonImage({ width = "w-full", height = "h-64" }: { width?: string; height?: string }) {
  return <div className={`${width} ${height} bg-muted rounded-lg animate-pulse`} />
}

export function SkeletonText({ lines = 1, width = "w-full" }: { lines?: number; width?: string }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`${width} h-4 bg-muted rounded animate-pulse`} />
      ))}
    </div>
  )
}

export function SkeletonButton() {
  return <div className="h-10 bg-muted rounded-md animate-pulse" />
}
