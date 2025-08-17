import { useState, useEffect } from "react";
import { Column } from "@tanstack/react-table";

interface Props<TData> {
  column: Column<TData, unknown>;
  onSearchChange: (value: string) => void;
}

export default function ColumnFilter<TData>({
  column,
  onSearchChange,
}: Props<TData>) {
  const columnFilterValue = column.getFilterValue() as string;
  const [value, setValue] = useState(columnFilterValue ?? "");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearchChange(value);
    }, 500);
    return () => clearTimeout(timeout);
  }, [value, onSearchChange]);

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        column.setFilterValue(e.target.value);
      }}
      placeholder="Search..."
      className="border px-2 py-1 rounded w-full"
    />
  );
}
