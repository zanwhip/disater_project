"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import DataTable from "@/components/DataTable";
import { useProducts, useSearchProducts } from "@/hooks/useProducts";

interface Props {
  pageIndex: number;
  setPageIndex: (index: number) => void;
  searchQuery: string;
  onSearch: (value: string) => void;
}

export default function DataTableWrapper({
  pageIndex,
  setPageIndex,
  searchQuery,
  onSearch,
}: Props) {
  const pageSize = 10;
  const skip = pageIndex * pageSize;
  const searchEnabled = searchQuery.trim().length > 0;

  const {
    data: searchData,
    isLoading: isSearchLoading,
    isError: isSearchError,
  } = useSearchProducts(searchQuery, pageSize, skip, searchEnabled);

  const {
    data: defaultData,
    isLoading: isDefaultLoading,
    isError: isDefaultError,
  } = useProducts(pageSize, skip, !searchEnabled);

  const data = searchEnabled ? searchData : defaultData;
  const isLoading = searchEnabled ? isSearchLoading : isDefaultLoading;
  const isError = searchEnabled ? isSearchError : isDefaultError;

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <p className="p-4 text-red-500">Error loading data</p>;

  return (
    <DataTable
      data={data?.products ?? []}
      pageIndex={pageIndex}
      setPageIndex={setPageIndex}
      total={data?.total ?? 0}
      pageSize={pageSize}
      globalFilter={searchQuery}
      onGlobalSearch={onSearch}
    />
  );
}
