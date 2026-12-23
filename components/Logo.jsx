import Image from 'next/image'
import React from 'react'

const Logo = () => {
  return (
    <div className='flex text-center items-center gap-x-12'>
      <Image
        src="/logo/hawzim-logo-nav.png"
        alt='SG Dental Care Logo Image'
        width={120}
        height={80}
        priority
        className="w-auto h-auto object-contain"
      />
       <Image
        src="/logo/text-logo4.png"
        alt='SG Dental Care Logo Image'
        width={120}
        height={80}
        priority
        className="w-auto h-auto object-contain scale-125"
      />
    </div>
  )
}

export default Logo