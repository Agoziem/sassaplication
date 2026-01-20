import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const page = () => {
  return (
    <>
      <PageTitle pathname={'Attendance'} />
      <ComingSoon 
        title="Attendance Management" 
        description="Track and manage student attendance efficiently with our comprehensive attendance system."
      />
    </>
  )
}

export default page