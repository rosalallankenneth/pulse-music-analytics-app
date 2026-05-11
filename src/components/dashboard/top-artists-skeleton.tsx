import { DashboardSkeleton } from "@/components/ui/dashboard-skeleton";

export function TopArtistsSkeleton() {
  return (
    <div className="glass rounded-3xl p-6">
      <DashboardSkeleton className="h-8 w-48 mb-6" />

      <div className="space-y-3">
        {Array.from({ length: 10 }).map(
          (_, index) => (
            <div
              key={index}
              className="bg-white/5 rounded-2xl p-4 flex items-center gap-4"
            >
              <DashboardSkeleton className="w-5 h-5 rounded-md" />

              <DashboardSkeleton className="w-16 h-16 rounded-xl" />

              <div className="flex-1">
                <DashboardSkeleton className="h-5 w-40 mb-2" />

                <DashboardSkeleton className="h-4 w-28" />
              </div>

              <DashboardSkeleton className="h-5 w-12" />
            </div>
          )
        )}
      </div>
    </div>
  );
}