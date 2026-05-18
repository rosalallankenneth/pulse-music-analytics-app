import { DashboardSkeleton } from "@/components/ui/dashboard-skeleton";

export function TracksGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {Array.from({ length: 12 }).map(
        (_, index) => (
          <div
            key={index}
            className="glass rounded-3xl overflow-hidden"
          >
            <DashboardSkeleton className="aspect-square w-full" />

            <div className="p-4 space-y-3">
              <DashboardSkeleton className="h-6 w-3/4" />

              <DashboardSkeleton className="h-4 w-1/2" />

              <div className="flex items-center justify-between pt-2">
                <DashboardSkeleton className="h-3 w-24" />

                <DashboardSkeleton className="h-3 w-10" />
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}