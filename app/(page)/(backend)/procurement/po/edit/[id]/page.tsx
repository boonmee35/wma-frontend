import PurchaseOrderCreatePage from "@/components/pages/procurement/po/PurchaseOrderCreatePage";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default function PurchaseOrderEditPage({ params }: Props) {
  return <PurchaseOrderCreatePage editId={params.id} />;
}
