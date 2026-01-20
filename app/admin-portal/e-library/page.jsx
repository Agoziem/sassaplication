import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const ElibraryPage = () => {
  return (
    <div>
      <PageTitle pathname={'E-library'} />
      <ComingSoon 
        title="E-Library Management" 
        description="Manage and organize the school's digital library resources, track usage, and upload new educational materials."
      />
    </div>
  )
}

export default ElibraryPage