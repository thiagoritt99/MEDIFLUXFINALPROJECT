import React from 'react'

interface PageContainerProps {
    children: React.ReactNode
    className?: string;
}

const PageContainer: React.FC<PageContainerProps> = ({children, className}) => {
  return (
    <div className={`${className} flex flex-col space-y-14 mt-40 md:mt-5 md:ml-20 overflow-x-hidden`}>
      {children}
    </div>
  )
}

export default PageContainer
