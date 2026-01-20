import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const ElibraryPage = () => {
  return (
    <div>
      <PageTitle pathname={"Digital library"} />
      <ComingSoon 
        title="Digital Library" 
        description="Explore our vast collection of e-books, journals, and educational resources to support your learning journey."
      />
    </div>
  )
}

export default ElibraryPage