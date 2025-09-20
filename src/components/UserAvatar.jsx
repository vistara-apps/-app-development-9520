import React from 'react'

function UserAvatar({ user, size = 'md' }) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg'
  }

  const initials = user ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}` : 'U'
  
  return (
    <div className={`
      ${sizeClasses[size]} 
      bg-primary text-white rounded-full flex items-center justify-center font-medium
    `}>
      {initials}
    </div>
  )
}

export default UserAvatar