import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const StudySchedulePage = () => {
  return (
    <div>
      <PageTitle pathname={"Study Schedule"} />
      <ComingSoon 
        title="Personalized Study Schedule" 
        description="Create and manage your personalized study schedule with smart recommendations and time management tools."
      />
    </div>
  )
}

export default StudySchedulePage