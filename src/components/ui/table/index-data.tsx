import React, { ReactNode } from "react";

// Props for Table
interface TableProps {
  children: ReactNode; // Table content (thead, tbody, etc.)
  className?: string; // Optional className for styling
}

// Props for TableHeader
interface TableHeaderProps {
  children: ReactNode; // Header row(s)
  className?: string; // Optional className for styling
}

// Props for TableBody
interface TableBodyProps {
  children: ReactNode; // Body row(s)
  className?: string; // Optional className for styling
}

// Props for TableRow
interface TableRowProps {
  children: ReactNode; // Cells (th or td)
  className?: string; // Optional className for styling
}

// Props for TableHead
interface TableHeadProps {
  children: ReactNode; // Cell content
  className?: string; // Optional className for styling
}

// Props for TableCell
interface TableCellProps {
  children: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
}

// Table Component
const Table: React.FC<TableProps> = ({ children, className }) => {
  return (
    <div className="w-full overflow-x-auto">
      <table
        className={`w-full table-fixed border-collapse ${className ?? ""}`}
      >
        {children}
      </table>
    </div>
  );
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({
  children,
  className,
}) => {
  return (
    <thead className={className}>
      {children}
    </thead>
  );
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({
  children,
  className,
}) => {
  return (
    <tbody className={className}>
      {children}
    </tbody>
  );
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({
  children,
  className,
}) => {
  return (
    <tr
      className={`border-b border-gray-200 last:border-b-0 ${className ?? ""}`}
    >
      {children}
    </tr>
  );
};

const TableHead: React.FC<TableHeadProps> = ({
  children,
  className,
}) => {
  return (
    <th
      className={`border-r border-gray-200 px-4 py-4 text-left font-semibold text-gray-900 last:border-r-0 ${
        className ?? ""
      }`}
    >
      {children}
    </th>
  );
};

// TableCell Component
const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className,
}) => {
  const CellTag = isHeader ? "th" : "td";

  return (
    <CellTag
      className={`border-r border-gray-200 last:border-r-0 ${className ?? ""}`}
    >
      {children}
    </CellTag>
  );
};

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
