import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const Elibrary = () => {
  return (
    <>
      <PageTitle pathname={'E-library'} />
      <ComingSoon 
        title="Digital Library" 
        description="Access thousands of educational resources, textbooks, and teaching materials in our digital library."
      />
    </>
  )
}

export default Elibrary