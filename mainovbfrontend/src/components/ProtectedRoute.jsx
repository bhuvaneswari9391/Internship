import React from 'react'
import { Navigate } from 'react-router-dom'
import { isLoggedIn, getRole } from '../utils/auth'

export default function ProtectedRoute({ roles = [], children }){
  if(!isLoggedIn()) return <Navigate to="/login" />
  const role = getRole()
  if(roles.length && !roles.includes(role)) return <Navigate to="/" />
  return children
}
