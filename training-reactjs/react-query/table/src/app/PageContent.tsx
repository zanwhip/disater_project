"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

import DataTable from "@/components/DataTable";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useProducts, useSearchProducts } from "@/hooks/useProducts";

export default function PageContent() {
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get("search") ?? "";
  const initialPage = Number(searchParams.get("page") ?? 0);

  const [pageIndex, setPageIndex] = useState(initialPage);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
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

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    params.set("page", pageIndex.toString());
    window.history.replaceState(null, "", `?${params.toString()}`);
  }, [searchQuery, pageIndex]);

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
      onGlobalSearch={(value) => {
        setPageIndex(0);
        setSearchQuery(value);
      }}
    />
  );
}
