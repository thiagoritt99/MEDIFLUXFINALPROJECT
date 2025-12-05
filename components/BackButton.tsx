import Image from 'next/image'
import React, { ReactNode } from 'react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'

interface BackButtonProps {
    onClick: () => void
    arrow?: boolean;
    label?: string;
    className?: string;
    icon?: ReactNode;
}

const BackButton: React.FC<BackButtonProps> = ({
  onClick, 
  arrow,
  label,
  className,
  icon
}) => {
    const router = useRouter()
  return (
    <div className={`${className} hover:shadow-md shadow-md rounded-md hover:shadow-neutral-200 shadow-black trasition`}>
        <Button
          variant="outline"
          size="sm"
          onClick={onClick}
          className="shad-gray-btn py-1 px-4"
        >
          {arrow &&
          <Image
            src="/assets/icons/arrow-black.svg"
            width={40}
            height={40}
            alt="arrow"
          />
        }{icon || null}{label}
        </Button>
        </div>
  )
}

export default BackButton
