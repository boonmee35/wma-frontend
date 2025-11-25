import BudgetEditForm from "@/components/pages/procurement/budget/BudgetEditForm";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default async function page({ params }: Props) {
  const { id } = await params;
  return (
    <BudgetEditForm id={id} />
  );
}
