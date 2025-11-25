import EditAnnouncementForm from "@/components/pages/procurement/announcement/EditAnnouncementForm";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default function Page({ params }: Props) {
  return <EditAnnouncementForm id={params.id} />;
}