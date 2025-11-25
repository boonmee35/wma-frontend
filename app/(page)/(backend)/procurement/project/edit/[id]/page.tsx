import EditProject from "@/components/pages/procurement/project/EditProject";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}
export default async function page({ params }: Props) {
  return (
    <>
      <EditProject id={params.id} />
    </>
  );
}
