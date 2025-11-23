import React, { ReactNode, useState, useMemo, useEffect } from "react";
import {
  Loader2,
  Inbox,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// -----------------------
// 1. Interfaces
// -----------------------

export interface Column<T> {
  header: string;
  accessorKey?: keyof T;
  render?: (row: T) => ReactNode;
  width?: string; // กำหนดความกว้าง เช่น "150px", "20%"
  className?: string;
  align?: "left" | "center" | "right";
}

interface PaginationConfig {
  currentPage: number;
  totalPages: number;
  totalItems?: number;
  itemsPerPage?: number;
  onPageChange: (page: number) => void;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number;
  isLoading?: boolean;
  emptyMessage?: string;

  // New Features
  enableSelection?: boolean; // เปิดใช้งาน Checkbox
  onSelectionChange?: (selectedItems: T[]) => void; // Callback เมื่อเลือก

  enableSearch?: boolean; // เปิดใช้งาน Search Bar
  searchPlaceholder?: string;

  pagination?: PaginationConfig; // ยัด Pagination เข้ามาข้างใน
}

// -----------------------
// 2. Sub-Component: Internal Pagination
// -----------------------
function TablePagination({ config }: { config: PaginationConfig }) {
  const {
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage = 10,
    onPageChange,
  } = config;
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems || 0);

  if (totalPages <= 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 px-6 border-t border-gray-200 bg-white">
      <div className="text-sm text-gray-500">
        {totalItems !== undefined ? (
          <>
            แสดง{" "}
            <span className="font-semibold text-gray-900">{startItem}</span> ถึง{" "}
            <span className="font-semibold text-gray-900">{endItem}</span>{" "}
            จากทั้งหมด{" "}
            <span className="font-semibold text-gray-900">{totalItems}</span>{" "}
            รายการ
          </>
        ) : (
          <>
            หน้า {currentPage} จาก {totalPages}
          </>
        )}
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={16} />
        </button>
        {/* Simple Page Info */}
        <span className="px-4 text-sm font-medium text-gray-700">
          {currentPage} / {totalPages}
        </span>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

// -----------------------
// 3. Main Component
// -----------------------
export default function DataTable<T>({
  columns,
  data,
  keyExtractor,
  isLoading = false,
  emptyMessage = "ไม่พบข้อมูลรายการ",
  enableSelection = false,
  onSelectionChange,
  enableSearch = false,
  searchPlaceholder = "ค้นหาข้อมูล...",
  pagination,
}: DataTableProps<T>) {
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(
    new Set()
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Helper: Alignment Class
  const getAlignClass = (align?: string) => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      default:
        return "text-left";
    }
  };

  // --- Logic: Search Filter (Client-side simple search) ---
  const filteredData = useMemo(() => {
    if (!enableSearch || !searchQuery) return data;

    const lowerQuery = searchQuery.toLowerCase();
    return data.filter((item) => {
      // ค้นหาจากทุก field ที่ระบุ accessorKey
      return columns.some((col) => {
        if (col.accessorKey) {
          const val = item[col.accessorKey];
          return String(val).toLowerCase().includes(lowerQuery);
        }
        return false;
      });
    });
  }, [data, searchQuery, enableSearch, columns]);

  // --- Logic: Selection ---
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allIds = filteredData.map(keyExtractor);
      setSelectedIds(new Set(allIds));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectRow = (id: string | number) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  // Notify parent when selection changes
  useEffect(() => {
    if (!onSelectionChange) return;

    const selectedItems = filteredData.filter((item) =>
      selectedIds.has(keyExtractor(item))
    );

    // เรียก callback ส่งค่ากลับไป
    onSelectionChange(selectedItems);
  }, [selectedIds]);

  const isAllSelected =
    filteredData.length > 0 && selectedIds.size === filteredData.length;
  const isSomeSelected =
    selectedIds.size > 0 && selectedIds.size < filteredData.length;

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      {/* --- Toolbar: Search --- */}
      {enableSearch && (
        <div className="flex justify-end p-4 border-b border-gray-200 bg-white">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#003B71] focus:outline-none w-full"
            />
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={16}
            />
          </div>
        </div>
      )}

      {/* --- Table Area --- */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-gray-600">
          {/* Header */}
          <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold border-b border-gray-200">
            <tr>
              {/* Checkbox Header */}
              {enableSelection && (
                <th className="px-6 py-4 w-10 text-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-[#003B71] focus:ring-[#003B71]"
                    checked={isAllSelected}
                    ref={(input) => {
                      if (input) input.indeterminate = isSomeSelected;
                    }}
                    onChange={handleSelectAll}
                  />
                </th>
              )}

              {/* Columns Header */}
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`px-6 py-4 whitespace-nowrap ${getAlignClass(
                    col.align
                  )} ${col.className || ""}`}
                  style={{ width: col.width }} // Support Custom Width
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr>
                <td
                  colSpan={columns.length + (enableSelection ? 1 : 0)}
                  className="px-6 py-20 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-3 text-gray-400">
                    <Loader2 className="animate-spin w-8 h-8 text-[#003B71]" />
                    <span>กำลังโหลดข้อมูล...</span>
                  </div>
                </td>
              </tr>
            ) : filteredData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (enableSelection ? 1 : 0)}
                  className="px-6 py-20 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-3 text-gray-400">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                      <Inbox size={32} />
                    </div>
                    <span>{emptyMessage}</span>
                  </div>
                </td>
              </tr>
            ) : (
              filteredData.map((row) => {
                const rowId = keyExtractor(row);
                const isSelected = selectedIds.has(rowId);

                return (
                  <tr
                    key={rowId}
                    className={`transition-colors duration-150 ${
                      isSelected ? "bg-blue-50" : "hover:bg-gray-50"
                    }`}
                  >
                    {/* Checkbox Cell */}
                    {enableSelection && (
                      <td className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectRow(rowId)}
                          className="w-4 h-4 rounded border-gray-300 text-[#003B71] focus:ring-[#003B71]"
                        />
                      </td>
                    )}

                    {/* Data Cells */}
                    {columns.map((col, colIndex) => {
                      const cellContent = col.render
                        ? col.render(row)
                        : col.accessorKey
                        ? (row[col.accessorKey] as ReactNode)
                        : "-";

                      return (
                        <td
                          key={colIndex}
                          className={`px-6 py-4 ${getAlignClass(col.align)} ${
                            col.className || ""
                          }`}
                        >
                          {cellContent}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* --- Footer: Pagination --- */}
      {pagination && <TablePagination config={pagination} />}
    </div>
  );
}
