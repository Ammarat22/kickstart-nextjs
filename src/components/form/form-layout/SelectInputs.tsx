"use client";
import React, { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";
import Select from "../Select";
import { ChevronDownIcon } from "@/icons";
import Input from "../input/InputField";
import { Field, FieldLabel } from "@/components/ui/field";
import TextArea from "../input/TextArea";
import Button from "@/components/ui/button/Button";
import { Send } from "lucide-react";

export default function SelectInputs() {
  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];


  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };


  const [message, setMessage] = useState("");

  const multiOptions = [
    { value: "1", text: "Option 1", selected: false },
    { value: "2", text: "Option 2", selected: false },
    { value: "3", text: "Option 3", selected: false },
    { value: "4", text: "Option 4", selected: false },
    { value: "5", text: "Option 5", selected: false },
  ];

  return (
    <ComponentCard title="Example Form">
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <Label>First Name</Label>
            <Input type="text" placeholder='Enter first name' />
          </div>
          <div>
            <Label>Last Name</Label>
            <Input type="text" placeholder='Enter last name' />
          </div>
        </div>
        <div>
          <Label>Email</Label>
          <Input type="text" placeholder='Enter email address' />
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
        <Field>
          <FieldLabel htmlFor="textarea-message">Message</FieldLabel>
          <TextArea
            value={message}
            onChange={(value) => setMessage(value)}
            rows={6}
            className="!text-black"
          />
        <Button
          className="mt-4"
          type="submit"
          endIcon={<Send className="h-4 w-full" />}
        >
          Send Message
        </Button>
        </Field>
      </div>
    </ComponentCard>
  );
}
