import PageTitle from '@/components/PageTitle/PageTitle'
import ComingSoon from '@/components/ComingSoon/ComingSoon'
import React from 'react'

const PaymentPage = () => {
  return (
    <div>
      <PageTitle pathname={"Payment Portal"} />
      <ComingSoon 
        title="Payment Portal" 
        description="Make secure online payments for tuition, fees, and other school expenses. View payment history and download receipts."
      />
    </div>
  )
}

export default PaymentPage