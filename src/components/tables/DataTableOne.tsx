import React from "react";
import { ArrowUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table/index-data";

import Image from "next/image";

interface User {
  id: number;
  name: string;
  image: string;
  position: string;
  office: string;
  age: number;
  startDate: string;
  salary: string;
}

// Define the table data using the interface
const tableData: User[] = [
  {
    id: 1,
    name: "Abram Schleifer",
    image: "/images/user/user-17.jpg",
    position: "Sales Assistant",
    office: "Edinburgh",
    age: 57,
    startDate: "25 Apr, 2027",
    salary: "$89,500",
  },
  {
    id: 2,
    name: "Charlotte Anderson",
    image: "/images/user/user-18.jpg",
    position: "Marketing Manager",
    office: "London",
    age: 42,
    startDate: "12 Mar, 2025",
    salary: "$105,000",
  },
  {
    id: 3,
    name: "Ethan Brown",
    image: "/images/user/user-19.jpg",
    position: "Software Engineer",
    office: "San Francisco",
    age: 30,
    startDate: "01 Jan, 2024",
    salary: "$120,000",
  },
  {
    id: 4,
    name: "Isabella Davis",
    image: "/images/user/user-20.jpg",
    position: "UI/UX Designer",
    office: "Austin",
    age: 29,
    startDate: "18 Jul, 2025",
    salary: "$92,000",
  },
  {
    id: 5,
    name: "Lindsey Curtis",
    image: "/images/user/user-21.jpg",
    position: "Web Designer",
    office: "New York",
    age: 35,
    startDate: "10 Feb, 2026",
    salary: "$98,000",
  },
];

export default function DataTableOne() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
            {/* Table Header */}
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="w-[30%] px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>User</span>
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-gray-500" />
                  </div>
                </TableCell>

                <TableCell
                  isHeader
                  className="w-[22%] px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>Position</span>
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-gray-500" />
                  </div>
                </TableCell>

                <TableCell
                  isHeader
                  className="w-[17%] px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>Office</span>
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-gray-500" />
                  </div>
                </TableCell>

                <TableCell
                  isHeader
                  className="w-[7%] px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>Age</span>
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-gray-500" />
                  </div>
                </TableCell>

                <TableCell
                  isHeader
                  className="w-[14%] px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>Start Date</span>
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-gray-500" />
                  </div>
                </TableCell>

                <TableCell
                  isHeader
                  className="w-[10%] px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>Salary</span>
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-gray-500" />
                  </div>
                </TableCell>
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {tableData.map((user) => (
                <TableRow key={user.id}>
                  {/* User */}
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 shrink-0 overflow-hidden rounded-full">
                        <Image
                          width={40}
                          height={40}
                          src={user.image}
                          alt={user.name}
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="block truncate font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {user.name}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* Position */}
                  <TableCell className="px-4 py-3 text-gray-800 text-start text-theme-sm dark:text-gray-400">
                    {user.position}
                  </TableCell>

                  {/* Office */}
                  <TableCell className="px-4 py-3 text-gray-800 text-start text-theme-sm dark:text-gray-400">
                    {user.office}
                  </TableCell>

                  {/* Age */}
                  <TableCell className="px-4 py-3 text-gray-800 text-start text-theme-sm dark:text-gray-400">
                    {user.age}
                  </TableCell>

                  {/* Start Date */}
                  <TableCell className="px-4 py-3 text-gray-800 text-start text-theme-sm dark:text-gray-400">
                    {user.startDate}
                  </TableCell>

                  {/* Salary */}
                  <TableCell className="px-4 py-3 text-gray-800 text-start text-theme-sm dark:text-gray-400">
                    {user.salary}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}