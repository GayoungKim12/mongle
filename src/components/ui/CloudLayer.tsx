import { ReactNode } from 'react'

interface CloudLayerProps {
  children: ReactNode
  className?: string
}

export default function CloudLayer({ children, className = '' }: CloudLayerProps) {
  return (
    <div className={`glass rounded-cloud p-5 mb-5 ${className}`}>
      {children}
    </div>
  )
}
