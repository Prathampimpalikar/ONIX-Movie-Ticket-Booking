import React from 'react'
import { Play } from 'lucide-react'

const BrandLogo = ({ className = '' }) => {
    return (
        <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
            <div className='w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/25'>
                <Play className='w-4 h-4 text-white fill-white ml-0.5' />
            </div>
            <span className='text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-none'>
                ON<span className='text-primary'>IX</span>
            </span>
        </div>
    )
}

export default BrandLogo
