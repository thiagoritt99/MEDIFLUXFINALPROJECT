import React from 'react'

interface MainProps {
    children: React.ReactNode
    className?: string;
}

const Main: React.FC<MainProps> = ({children, className}) => {
  return (
    <div  className={`${className} overflow-hidden flex flex-col items-center space-y-6 px-[1%] pb-12 xl:space-y-12 xl:px-12x`}>
      {children}
    </div>
  )
}

export default Main
