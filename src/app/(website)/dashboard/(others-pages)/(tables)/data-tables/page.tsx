import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { DataPagination } from "@/components/tables/data-pagination";
import DataTableOne from "@/components/tables/DataTableOne";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Next.js Data Table | TailAdmin - Next.js Dashboard Template",
  description:
    "This is Next.js Data Table  page for TailAdmin  Tailwind CSS Admin Dashboard Template",
  // other metadata
};

export default function DataTables() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Data Table" />
      <div className="space-y-6">
        <ComponentCard title="Data Table 1">
          <DataPagination />
          <DataTableOne />
        </ComponentCard>
      </div>
    </div>
  );
}
