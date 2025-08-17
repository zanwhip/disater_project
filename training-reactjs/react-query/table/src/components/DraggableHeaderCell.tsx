"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Header, flexRender } from "@tanstack/react-table";
import { AiOutlinePushpin } from "react-icons/ai";
import { BsArrowsMove } from "react-icons/bs";

interface DraggableHeaderCellProps<TData> {
  header: Header<TData, unknown>;
}

export function DraggableHeaderCell<TData>({
  header,
}: DraggableHeaderCellProps<TData>) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: header.column.id,
    });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform) || undefined,
    transition: transition || undefined,
    width: header.getSize(),
    position: "relative",
  };

  const isPinned = header.column.getIsPinned();

  return (
    <th
      ref={setNodeRef}
      style={style}
      className="border px-4 py-2 text-left bg-gray-200 relative"
    >
      {header.isPlaceholder ? null : (
        <div className="flex items-center justify-between gap-2">
          <div
            {...{
              className: header.column.getCanSort()
                ? "cursor-pointer select-none"
                : "",
              onClick: header.column.getToggleSortingHandler(),
            }}
          >
            {flexRender(header.column.columnDef.header, header.getContext())}
            {{
              asc: " 🔼",
              desc: " 🔽",
            }[header.column.getIsSorted() as string] ?? null}
          </div>

          <div className="flex gap-2 items-center">
            <button
              onClick={() => header.column.pin(isPinned ? false : "left")}
              className={isPinned ? "text-yellow-500" : "text-gray-500"}
            >
              <AiOutlinePushpin />
            </button>
            <span
              {...attributes}
              {...listeners}
              className="cursor-move text-gray-500 hover:text-black"
            >
              <BsArrowsMove />
            </span>
          </div>
        </div>
      )}
      {header.column.getCanResize() && (
        <div
          onMouseDown={header.getResizeHandler()}
          onTouchStart={header.getResizeHandler()}
          className="absolute right-0 top-0 h-full w-1 bg-transparent hover:bg-blue-400 cursor-col-resize select-none"
        />
      )}
    </th> 
  );
}
