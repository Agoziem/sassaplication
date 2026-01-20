import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const ChatroomPage = () => {
  return (
    <div>
      <PageTitle pathname={'Online Community'} />
      <ComingSoon 
        title="Community Management" 
        description="Monitor and manage the school's online community, facilitate discussions, and ensure a safe learning environment."
      />
    </div>
  )
}

export default ChatroomPage