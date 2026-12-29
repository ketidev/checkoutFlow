import type { ReactNode } from "react";

export type TableColumn<T> =
  | {
      [K in keyof T]: {
        key: K;
        label: string;
        render?: (value: T[K], row: T) => ReactNode;
        className?: string;
      };
    }[keyof T]
  | {
      key: "cart";
      label: string;
      render: (_value: undefined, row: T) => ReactNode;
      className?: string;
    };

export interface GenericTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;

  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
    onPageChange: (page: number) => void;
  };
}
