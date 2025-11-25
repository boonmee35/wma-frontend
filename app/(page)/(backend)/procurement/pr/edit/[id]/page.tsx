import EditPrForm from "@/components/pages/procurement/pr/EditPrForm";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default function Page({ params }: Props) {
  return <EditPrForm id={params.id} />;
}
