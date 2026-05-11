import { DashboardSkeleton } from "@/components/ui/dashboard-skeleton";

export function AudioSidebarSkeleton() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6">
        <DashboardSkeleton className="h-8 w-40 mb-6" />

        <DashboardSkeleton className="h-[320px] w-full rounded-3xl" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map(
          (_, index) => (
            <div
              key={index}
              className="glass rounded-3xl p-5"
            >
              <DashboardSkeleton className="h-4 w-24 mb-4" />

              <DashboardSkeleton className="h-10 w-16 mb-6" />

              <DashboardSkeleton className="h-2 w-full rounded-full" />
            </div>
          )
        )}
      </div>

      <div className="glass rounded-3xl p-6">
        <DashboardSkeleton className="h-4 w-28 mb-4" />

        <DashboardSkeleton className="h-16 w-24 mb-4" />

        <DashboardSkeleton className="h-4 w-12" />
      </div>
    </div>
  );
}