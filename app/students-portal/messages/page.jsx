import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const MessagingPage = () => {
  return (
    <div>
      <PageTitle pathname={"Messaging Section"} />
      <ComingSoon 
        title="Student Messaging" 
        description="Communicate with your teachers and classmates. Receive important updates and announcements from the school."
      />
    </div>
  )
}

export default MessagingPage