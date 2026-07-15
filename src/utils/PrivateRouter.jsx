import React, { Children } from 'react'
import { Navigate } from 'react-router-dom'

const PrivateRouter = ({children}) => {
  let user=JSON.parse(localStorage.getItem('user'))
  return user ? children : <Navigate to='/login' replace/>
}

export default PrivateRouter
