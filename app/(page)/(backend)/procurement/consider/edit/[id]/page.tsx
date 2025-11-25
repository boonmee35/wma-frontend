import EditConsiderationForm from "@/components/pages/procurement/Consider/EditConsiderationForm";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default function Page({ params }: Props) {
  return <EditConsiderationForm id={params.id} />;
}