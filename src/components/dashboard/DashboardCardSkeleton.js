import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

export default function DashboardCardSkeleton() {
  return (
    <SkeletonTheme
      baseColor="var(--skeleton-base)"
      highlightColor="var(--skeleton-highlight)"
    >
      <div className="max-w-4xl m-auto p-2 mb-5 border dark:border-slate-700">
        <div className="flex justify-between text-sm m-2 font-bold">
          <Skeleton width={140} height={20} />
          <Skeleton width={80} height={20} />
        </div>

        {[1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-wrap justify-between max-w-4xl m-auto p-2 my-5"
          >
            <div className="flex">
              <Skeleton
                width={80}
                height={128}
                className="rounded"
                style={{ borderRadius: "0.5rem" }}
              />

              <div className="ml-2 mt-1">
                <Skeleton width={180} height={22} />

                <Skeleton width={100} height={22} className="mt-3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </SkeletonTheme>
  );
}
