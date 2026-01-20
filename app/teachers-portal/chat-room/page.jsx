import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const ChatPage = () => {
  return (
    <>
      <PageTitle pathname={'Online Community'} />
      <ComingSoon 
        title="Teachers' Community" 
        description="Connect with fellow educators, share resources, and collaborate on teaching strategies in our online community."
      />
    </>
  )
}

export default ChatPage