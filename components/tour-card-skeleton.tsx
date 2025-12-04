import { SkeletonImage, SkeletonText, SkeletonButton } from "./skeleton-loader"

export function TourCardSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <SkeletonImage height="h-64" />
      <div className="flex flex-col gap-3">
        <SkeletonText />
        <SkeletonText />
        <SkeletonText lines={2} />
        <SkeletonText width="w-1/2" />
        <SkeletonButton />
      </div>
    </div>
  )
}
