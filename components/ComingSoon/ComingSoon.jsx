import React from 'react'
import './ComingSoon.css'

const ComingSoon = ({ title, description }) => {
  return (
    <div className="coming-soon-container">
      <div className="coming-soon-content">
        <div className="icon-wrapper">
          <i className="bi bi-hourglass-split"></i>
        </div>
        <h2 className="coming-soon-title">{title || 'Coming Soon'}</h2>
        <p className="coming-soon-description">
          {description || 'This feature is currently under development and will be available soon.'}
        </p>
        <div className="progress-dots">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>
    </div>
  )
}

export default ComingSoon
