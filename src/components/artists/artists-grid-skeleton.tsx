import { DashboardSkeleton } from "@/components/ui/dashboard-skeleton";

export function ArtistsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map(
        (_, index) => (
          <div
            key={index}
            className="glass rounded-3xl overflow-hidden"
          >
            <DashboardSkeleton className="aspect-square w-full" />

            <div className="p-5">
              <DashboardSkeleton className="h-6 w-40 mb-4" />

              <DashboardSkeleton className="h-2 w-full rounded-full" />
            </div>
          </div>
        )
      )}
    </div>
  );
}