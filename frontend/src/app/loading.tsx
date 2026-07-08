import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main aria-busy className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-8">
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="h-6 w-2/3" />
      <Skeleton className="h-[420px] w-full rounded-2xl" />
    </main>
  );
}
