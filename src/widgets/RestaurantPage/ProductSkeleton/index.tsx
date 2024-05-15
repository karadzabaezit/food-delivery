import { Skeleton } from "@/components/shared-ui/Skeleton";

const ProductSkeleton = () => {
  return (
    <div className="m-1 max-w-full rounded-[14px] p-3">
      <Skeleton className="relative mb-3 h-44 w-full rounded-[14px]" />
      <div className="mb-2 space-y-2">
        <Skeleton className="h-8 w-[100px]" />
        <Skeleton className="h-10 w-[200px]" />
      </div>
      <Skeleton className="mb-1 mt-4 h-4 w-[50px]" />
      <Skeleton className="h-12 w-full rounded-2xl" />
    </div>
  );
};

export default ProductSkeleton;
