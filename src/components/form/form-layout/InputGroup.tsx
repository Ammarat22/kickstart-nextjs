"use client";
import React from "react";
import ComponentCard from "../../common/ComponentCard";
import Input from "../input/InputField";
import { EnvelopeIcon } from "../../../icons";
import { User, Lock, ArrowRight } from "lucide-react";
import Button from "@/components/ui/button/Button";

export default function InputGroup() {

  return (
    <ComponentCard title="Example Form with Input Icons">
      <div className="space-y-6">
        <div>
          <div className="relative">
            <Input
              placeholder="Username"
              type="text"
              className="pl-[42px]"
            />
            <span className="absolute left-0 top-1/2 -translate-y-1/2 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <User size={20} />
            </span>
          </div>
        </div>
        {/* Email */}
        <div>
          <div className="relative">
            <Input
              placeholder="Email Address"
              type="text"
              className="pl-[42px]"
            />
            <span className="absolute left-0 top-1/2 -translate-y-1/2 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <EnvelopeIcon />
            </span>
          </div>
        </div>
         {/* Password */}
        <div>
          <div className="relative">
            <Input
              placeholder="Password"
              type="password"
              className="pl-[42px]"
            />

            <span className="absolute left-0 top-1/2 -translate-y-1/2 px-3.5 py-3 text-gray-500 dark:text-gray-400">
              <Lock size={20} />
            </span>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <div className="relative">
            <Input
              placeholder="Confirm Password"
              type="password"
              className="pl-[42px]"
            />

            <span className="absolute left-0 top-1/2 -translate-y-1/2 px-3.5 py-3 text-gray-500 dark:text-gray-400">
              <Lock size={20} />
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          {/* Remember me */}
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300"
            />
            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Remember me
            </span>
          </label>
          {/* Create Account */}
          <Button
            type="button"
            className="flex items-center gap-2 text-sm font-semibold text-blue-600 "
          >
            Create Account
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </ComponentCard>
  );
}
