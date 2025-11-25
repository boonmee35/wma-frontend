import EditTorPage from "@/components/pages/procurement/tor/EditTorPage";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default function EditTorRoutePage({ params }: Props) {
  return <EditTorPage id={params.id} />;
}