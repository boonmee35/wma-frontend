import ContractCreatePage from "@/components/pages/procurement/contract/ContractCreatePage";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default function ContractEditPage({ params }: Props) {
  return <ContractCreatePage editId={params.id} />;
}