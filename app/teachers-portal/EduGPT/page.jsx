import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const EduGPT = () => {
  return (
    <>
      <PageTitle pathname={'EduGPT'} />
      <ComingSoon 
        title="EduGPT AI Assistant" 
        description="Your AI-powered educational assistant for lesson planning, content generation, and teaching support will be available soon."
      />
    </>
  )
}

export default EduGPT