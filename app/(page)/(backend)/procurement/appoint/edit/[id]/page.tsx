import CommitteeAppointmentPage from "@/components/pages/procurement/committee/CommitteeAppointment";
import React from "react";

interface Props {
  params: {
    id: string;
  };
}

export default function EditCommitteeAppointmentPage({ params }: Props) {
  return <CommitteeAppointmentPage id={params.id} />;
}