import React from 'react'
import './NotFount.css'

function NotFount() {
  return (
    <div className="error-page">
      <h1 className="error-code">404</h1>
      <h2 className="error-title">Page Not Found</h2>
      <p className="error-text">
        Kechirasiz, siz qidirgan sahifa topilmadi.
      </p>

      <a href="/" className="error-btn">
        🏠 Home ga qaytish
      </a>
    </div>
  )
}

export default NotFount
