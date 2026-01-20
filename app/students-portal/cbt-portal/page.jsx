import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const CbtPage = () => {
  return (
    <div>
      <PageTitle pathname={"CBT Portal"} />
      <ComingSoon 
        title="Computer-Based Testing" 
        description="Access your computer-based tests and exams. Complete assessments online with a modern, user-friendly interface."
      />
    </div>
  )
}

export default CbtPage