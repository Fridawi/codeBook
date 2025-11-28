import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ProductDetailSkeleton() {
  return (
    <SkeletonTheme
      baseColor="var(--skeleton-base)"
      highlightColor="var(--skeleton-highlight)"
    >
      <main>
        <section>
          <h1 className="mt-10 mb-5 text-center">
            <Skeleton width={300} height={45} className="mx-auto" />
          </h1>

          <p className="mb-5 text-center">
            <Skeleton width={500} height={22} className="mx-auto" />
          </p>

          <div className="flex flex-wrap justify-around">
            <div className="max-w-xl my-3">
              <Skeleton height={450} width={350} className="rounded" />
            </div>

            <div className="max-w-xl my-3 w-full md:w-auto">
              {/* السعر */}
              <p className="mb-3">
                <Skeleton width={120} height={38} />
              </p>

              <p className="my-3">
                <Skeleton width={160} height={26} />
              </p>

              <div className="my-4 flex gap-3 flex-wrap">
                <Skeleton width={120} height={32} borderRadius={8} count={3} />
              </div>

              <p className="my-3">
                <Skeleton width={220} height={50} borderRadius={10} />
              </p>

              <div className="mt-5">
                <Skeleton height={18} count={2} />
                <Skeleton height={18} width="90%" />
                <Skeleton height={18} width="80%" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </SkeletonTheme>
  );
}
