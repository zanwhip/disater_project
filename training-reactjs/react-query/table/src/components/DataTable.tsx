"use client";

import { useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  VisibilityState,
  ColumnOrderState,
  RowSelectionState,
} from "@tanstack/react-table";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";

import TableToolbar from "./TableToolbar";
import { DraggableHeaderCell } from "./DraggableHeaderCell";

import { Product } from "@/types/product";

interface DataTableProps {
  data: Product[];
  pageIndex: number;
  setPageIndex: (index: number) => void;
  total: number;
  pageSize: number;
  onGlobalSearch: (value: string) => void;
  globalFilter: string;
}

export default function DataTable({
  data,
  pageIndex,
  setPageIndex,
  total,
  pageSize,
  onGlobalSearch,
  globalFilter,
}: DataTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnPinning, setColumnPinning] = useState<{
    left?: string[];
    right?: string[];
  }>({});
  const [columnSizing, setColumnSizing] = useState<Record<string, number>>({});

  const columns: ColumnDef<Product>[] = [
    {
      id: "select",
      header: () => (
        <input type="checkbox" checked={false} onChange={() => {}} />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
        />
      ),
      enablePinning: false,
      size: 50,
    },
    {
      accessorKey: "title",
      header: "Title",
      enableResizing: true,
      size: 200,
    },
    {
      accessorKey: "price",
      header: "Price",
      enableResizing: true,
      size: 120,
      cell: (info) => `$${info.getValue<number>().toFixed(2)}`,
    },
    {
      accessorKey: "category",
      header: "Category",
      enableResizing: true,
      size: 150,
    },
    {
      accessorKey: "stock",
      header: "Stock",
      enableResizing: true,
      size: 100,
    },
    {
      accessorKey: "brand",
      header: "Brand",
      enableResizing: true,
      size: 150,
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      columnOrder,
      rowSelection,
      columnPinning,
      columnSizing,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
    onRowSelectionChange: setRowSelection,
    onColumnPinningChange: setColumnPinning,
    onColumnSizingChange: setColumnSizing,
    columnResizeMode: "onChange",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setColumnOrder((old) => {
        const newOrder = old.length
          ? [...old]
          : table.getAllLeafColumns().map((c) => c.id);
        const oldIndex = newOrder.indexOf(active.id as string);
        const newIndex = newOrder.indexOf(over.id as string);
        newOrder.splice(oldIndex, 1);
        newOrder.splice(newIndex, 0, active.id as string);
        return newOrder;
      });
    }
  };

  return (
    <div>
      <TableToolbar
        table={table}
        globalFilter={globalFilter}
        setGlobalFilter={() => {}}
        onGlobalSearch={onGlobalSearch}
      />
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <table className="w-full border rounded">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="bg-gray-100">
                <SortableContext
                  items={headerGroup.headers.map((header) => header.column.id)}
                  strategy={horizontalListSortingStrategy}
                >
                  {headerGroup.headers.map((header) => (
                    <DraggableHeaderCell key={header.id} header={header} />
                  ))}
                </SortableContext>
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="border px-4 py-2"
                    style={{ width: cell.column.getSize() }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </DndContext>

      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => setPageIndex(pageIndex - 1)}
          disabled={pageIndex === 0}
          className="border px-4 py-2 rounded"
        >
          Previous
        </button>
        <span>
          Page {pageIndex + 1} of {Math.ceil(total / pageSize)}
        </span>
        <button
          onClick={() => setPageIndex(pageIndex + 1)}
          disabled={(pageIndex + 1) * pageSize >= total}
          className="border px-4 py-2 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
