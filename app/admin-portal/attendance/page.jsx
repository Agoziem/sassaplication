import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const AttendancePage = () => {
  return (
    <div>
      <PageTitle pathname={'Students Attendance'} />
      <ComingSoon 
        title="Attendance Overview" 
        description="View comprehensive attendance reports, track patterns, and manage school-wide attendance policies."
      />
    </div>
  )
}

export default AttendancePage