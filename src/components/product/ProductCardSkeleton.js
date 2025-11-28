import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

export default function ProductCardSkeleton() {
  return (
    <SkeletonTheme
      baseColor="var(--skeleton-base)"
      highlightColor="var(--skeleton-highlight)"
    >
      <div className="m-3 max-w-sm bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-md p-0">
        <div className="relative">
          <Skeleton height={256} width="100%" className="rounded-t-lg" />

          <span className="absolute top-4 left-2">
            <Skeleton width={90} height={28} />
          </span>
        </div>

        <div className="p-5 flex flex-col justify-between min-h-[350px]">
          <Skeleton width="80%" height={32} />

          <div className="mt-3">
            <Skeleton height={16} />
            <Skeleton height={16} />
            <Skeleton height={16} width="90%" />
          </div>

          <div className="flex items-center my-3">
            <Skeleton width={140} height={22} />
          </div>

          <div className="flex justify-between items-center mt-4">
            <Skeleton width={70} height={30} />
            <Skeleton width={140} height={42} borderRadius={8} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
