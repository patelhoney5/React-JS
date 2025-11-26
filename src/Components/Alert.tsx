import React, { ReactNode } from 'react'
interface props{
    children:ReactNode
}
const Alert = ({children}:props) => {
  return (
    <div>
      <h2 className='alert alert-primary'>{children}</h2>
    </div>
  )
}

export default Alert
