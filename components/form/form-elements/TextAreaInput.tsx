"use client";
import React, { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import TextArea from "../input/TextArea";
import Label from "../Label";
import { useForm } from "react-hook-form";

export default function TextAreaInput() {
  const { control } = useForm();
  const [message, setMessage] = useState("");
  const [messageTwo, setMessageTwo] = useState("");
  return (
    <ComponentCard title="Textarea input field">
      <div className="space-y-6">
        {/* Default TextArea */}
        <div>
          <Label>Description</Label>
          <TextArea
            name="description"
            control={control}
            value={message}
            onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)}
            rows={6}
          />
        </div>

        {/* Disabled TextArea */}
        <div>
          <Label>Description</Label>
          <TextArea name="description" control={control} rows={6} disabled />
        </div>

        {/* Error TextArea */}
        <div>
          <Label>Description</Label>
          <TextArea
            name="description"
            control={control}
            rows={6}
            value={messageTwo}
            error
            onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)}
            hint="Please enter a valid message."
          />
        </div>
      </div>
    </ComponentCard>
  );
}
