import { Skeleton } from "@/components/ui/skeleton";

export function SearchResultSkeleton() {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-5">
      <div className="flex gap-6 max-md:flex-col">
        <div className="shrink-0 w-[220px] max-md:w-full flex justify-center">
          <Skeleton className="w-[200px] h-[200px] max-md:w-[160px] max-md:h-[160px] rounded-md" />
        </div>

        <div className="flex-1 min-w-0">
          <Skeleton className="h-6 w-3/4" />

          <div className="flex items-center gap-2 mt-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-10" />
          </div>

          <Skeleton className="h-7 w-20 mt-3" />

          <Skeleton className="h-4 w-full mt-3" />
          <Skeleton className="h-4 w-5/6 mt-2" />

          <Skeleton className="h-5 w-20 mt-3 rounded-full" />

          <Skeleton className="h-9 w-32 mt-4 rounded-full" />
        </div>
      </div>
    </div>
  );
}
