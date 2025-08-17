"use client";

import { FormEvent, useState } from "react";
import { Table } from "@tanstack/react-table";

import { exportToCSV } from "@/utils/exportCSV";
import { MESSAGE } from "@/constants/messages";

interface TableToolbarProps<TData extends object> {
  table: Table<TData>;
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
  onGlobalSearch: (value: string) => void;
}

export default function TableToolbar<TData extends object>({
  table,
  globalFilter,
  onGlobalSearch,
}: TableToolbarProps<TData>) {
  const [inputValue, setInputValue] = useState(globalFilter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onGlobalSearch(inputValue);
  };

  const handleExportAll = () => {
    const allRows = table.getRowModel().rows.map((row) => row.original);
    exportToCSV<TData>(allRows, "all_rows");
  };

  const handleExportFiltered = () => {
    const filteredRows = table.getFilteredRowModel().rows.map((row) => row.original);
    exportToCSV<TData>(filteredRows, "filtered_rows");
  };

  const handleExportSelected = () => {
    const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original);
    if (selectedRows.length === 0) {
      alert(MESSAGE.table.noSelectedRows);
      return;
    }
    exportToCSV<TData>(selectedRows, "selected_rows");
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4 p-2 border rounded bg-gray-50">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder="Search..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border px-3 py-2 rounded w-64"
        />
        <button
          type="submit"
          className="border px-3 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex flex-wrap gap-2">
          {table.getAllLeafColumns().map((column) => (
            <label key={column.id} className="flex items-center gap-1 text-sm">
              <input
                type="checkbox"
                checked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
              />
              {column.id}
            </label>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleExportAll}
            className="border px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600"
          >
            Export All
          </button>
          <button
            onClick={handleExportFiltered}
            className="border px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600"
          >
            Export Filtered
          </button>
          <button
            onClick={handleExportSelected}
            className="border px-3 py-1 rounded bg-purple-500 text-white hover:bg-purple-600"
          >
            Export Selected
          </button>
        </div>
      </div>
    </div>
  );
}
