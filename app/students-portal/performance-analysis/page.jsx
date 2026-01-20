import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const PerformancePage = () => {
  return (
    <div>
      <PageTitle pathname={"Performance Analysis"} />
      <ComingSoon 
        title="Performance Analytics" 
        description="Track your academic progress with detailed performance analytics, charts, and insights to help you improve."
      />
    </div>
  )
}

export default PerformancePage