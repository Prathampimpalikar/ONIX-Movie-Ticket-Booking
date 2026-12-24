import React from 'react'
import { assets } from '../assets/assets'

const BrandLogo = ({ className = '', size = 'md' }) => {
    const imgSize = size === 'lg' ? 'w-14 h-14 rounded-2xl' : 'w-10 h-10 rounded-xl'
    const textSize = size === 'lg' ? 'text-3xl' : 'text-2xl'

    return (
        <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
            <div className={`${imgSize} overflow-hidden bg-black border border-gray-200 dark:border-white/15 shadow-md shrink-0 flex items-center justify-center`}>
                <img
                    src={assets.oinxLogo}
                    alt='OINX Logo'
                    className='w-full h-full object-cover scale-105'
                />
            </div>
            <div className='flex flex-col leading-none'>
                <span className={`${textSize} font-extrabold tracking-tight text-gray-900 dark:text-white`}>
                    OIN<span className='text-primary'>X</span>
                </span>
                {size === 'lg' && (
                    <span className='text-[10px] font-semibold tracking-widest text-gray-500 dark:text-gray-400 uppercase mt-0.5'>
                        Movie Ticket Booking
                    </span>
                )}
            </div>
        </div>
    )
}

export default BrandLogo
