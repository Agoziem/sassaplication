import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const MessagesPage = () => {
  return (
    <>
      <PageTitle pathname={'Messaging Section'} />
      <ComingSoon 
        title="Secure Messaging" 
        description="Send and receive messages securely with students, parents, and fellow teachers. Stay connected with the school community."
      />
    </>
  )
}

export default MessagesPage