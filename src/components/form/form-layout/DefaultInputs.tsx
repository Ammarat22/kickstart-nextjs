"use client";
import React, { useState } from 'react';
import ComponentCard from '../../common/ComponentCard';
import Input from '../input/InputField';
import { EyeCloseIcon, EyeIcon} from '../../../icons';
import Button from '@/components/ui/button/Button';

export default function DefaultInputs() {
  const [showPassword, setShowPassword] = useState(false);
  
  return (
    <ComponentCard title="Basic Form">
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <Input type="text" placeholder='Enter first name' />
          </div>
          <div>
            <Input type="text" placeholder='Email address' />
          </div>
        </div>
        <div>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
            >
              {showPassword ? (
                <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
              ) : (
                <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
              )}
            </button>
          </div>
        </div>
        <div>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
            >
              {showPassword ? (
                <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
              ) : (
                <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
              )}
            </button>
          </div>
        </div>
      <Button type="submit" className="w-full">
        Submit
      </Button>
      </div>
    </ComponentCard>
  );
}
