"use client";
import React, { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";
import Input from "../input/InputField";
import { ChevronDownIcon } from "@/icons";
import Select from "../Select";
import DatePicker from "../date-picker";
import Radio from "../input/Radio";

export default function FileInputExample() {
  const [selectedValue, setSelectedValue] = useState<string>("option2");

  const handleRadioChange = (value: string) => {
    setSelectedValue(value);
  };

  const options = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "others", label: "Others" },
  ];

  const categoryOptions = [
    { value: "category1", label: "Category 1" },
    { value: "category2", label: "Category 2" },
    { value: "category3", label: "Category 3" },
  ];

  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };

  const countryOptions = [
    { value: "morocco", label: "Morocco" },
    { value: "france", label: "France" },
    { value: "spain", label: "Spain" },
    { value: "canada", label: "Canada" },
    { value: "usa", label: "United States" },
  ];

  return (
    <ComponentCard title="Example Form">
      <div className="border-b border-gray-200 pb-4 dark:border-gray-800">
        <h3 className="text-base font-medium text-gray-800 dark:text-white">
          Personal Info
        </h3>
      </div>
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <Label>First Name</Label>
            <Input type="text" placeholder='Enter first name' />
          </div>
          <div>
            <Label>Last Name</Label>
            <Input type="text" placeholder='Enter last name' />
          </div>
        </div>
      </div>
      <div>
        <Label>Subject</Label>
        <div className="relative">
          <Select
            options={options}
            placeholder="Select an Option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
          <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
            <ChevronDownIcon />
          </span>
        </div>
      </div>
      <div>
        <DatePicker
          id="date-picker"
          label="Date of Birth"
          placeholder="Select a date"
          onChange={(dates, currentDateString) => {
            // Handle your logic
            console.log({ dates, currentDateString });
          }}
        />
      </div>
      <div>
        <Label>Category</Label>
        <div className="relative">
          <Select
            options={categoryOptions}
            placeholder="Select an Option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
          <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
            <ChevronDownIcon />
          </span>
        </div>
      </div>
      <div className="border-b border-gray-200 pb-4 dark:border-gray-800">
        <h3 className="text-base font-medium text-gray-800 dark:text-white">
          Address
        </h3>
      </div>
      <div className="space-y-6">
        <div>
          <Label>Street</Label>
          <Input type="text" placeholder='Enter street address' />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <Label>City</Label>
            <Input type="text" placeholder='Enter city' />
          </div>
          <div>
            <Label>State</Label>
            <Input type="text" placeholder='Enter state' />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <Label>Postal Code</Label>
            <Input type="text" placeholder='Enter postal code' />
          </div>
          <div>
            <Label>Country</Label>
            <select
              defaultValue=""
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            >
              <option value="" disabled>
                Select country
              </option>
              {countryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <h2 className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Membership:</h2>
        <Radio
          id="radio1"
          name="group1"
          value="option1"
          checked={selectedValue === "option1"}
          onChange={handleRadioChange}
          label="Free"
        />
        <Radio
          id="radio2"
          name="group1"
          value="option2"
          checked={selectedValue === "option2"}
          onChange={handleRadioChange}
          label="Premium"
        />
      </div>
      <div className="flex items-center justify-end gap-6 border-gray-200 pt-4 dark:border-gray-800">
        <button
          type="button"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Save Changes
        </button>
        <button
          type="button"
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Cancel
        </button>
      </div>
    </ComponentCard>
  );
}


