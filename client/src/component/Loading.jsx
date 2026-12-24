import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Loading = () => {
    const { nextUrl } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (nextUrl) {
            const timer = setTimeout(() => {
                navigate('/' + nextUrl)
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [nextUrl, navigate])

    return (
        <div className='flex flex-col justify-center items-center h-[80vh] bg-white dark:bg-[#050505] text-gray-900 dark:text-white gap-4'>
            <div className='animate-spin rounded-full h-14 w-14 border-4 border-gray-200 dark:border-gray-800 border-t-primary' />
            {nextUrl && (
                <p className='text-sm text-gray-500 dark:text-gray-400 font-medium'>
                    Confirming your booking, please wait...
                </p>
            )}
        </div>
    )
}

export default Loading
