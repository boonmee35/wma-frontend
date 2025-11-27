import CreateInventory from '@/components/pages/inventory/CreateInventory'
import React from 'react'

export default function page({ params }: { params: { id: string } }) {
  return (
    <div><CreateInventory editId={params.id}/></div>
  )
}
