import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const AnalyticsPage = () => {
  return (
    <div>
      <PageTitle pathname={'School Analytics'} />
      <ComingSoon 
        title="School Analytics Dashboard" 
        description="Get comprehensive insights and data analytics on school performance, student metrics, and institutional growth."
      />
    </div>
  )
}

export default AnalyticsPage