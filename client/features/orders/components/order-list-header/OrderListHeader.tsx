
import { Plus } from "lucide-react";
import Link from "next/link";

export default function OrderListHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center mt-3 mb-3 ">
       <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Orders
        </h1>

      <Link
        href="/orders/create"
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#6C47FF] px-4 text-sm font-medium text-white transition-colors hover:bg-[#5835E5]"
      >
        <Plus size={18} />
        Add Order
      </Link>
    </div>
  );
}
