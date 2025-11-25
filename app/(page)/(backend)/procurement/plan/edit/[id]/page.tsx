import EditPlan from "@/components/pages/procurement/plan/EditPlan";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default async function page({ params }: Props) {
  const { id } = await params;
  return (
    <>
      <EditPlan id={id} />
    </>
  );
}
