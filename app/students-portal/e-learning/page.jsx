import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const ElearningPage = () => {
  return (
    <div>
      <PageTitle pathname={"E-learning"} />
      <ComingSoon 
        title="Interactive E-Learning" 
        description="Access interactive courses, video lessons, and engaging learning materials tailored to your curriculum."
      />
    </div>
  )
}

export default ElearningPage