import Fuse from "fuse.js";
import { Row } from "@tanstack/react-table";

export function fuzzyFilter<TData>(
  row: Row<TData>,
  columnId: string,
  filterValue: string
) {
  const value = row.getValue<string>(columnId);
  if (!filterValue) return true;
  const fuse = new Fuse([value], { threshold: 0.3 });
  return fuse.search(filterValue).length > 0;
}
