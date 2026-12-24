import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Moon, Sun } from 'lucide-react'
import { UserButton, useUser } from '@clerk/clerk-react'
import BrandLogo from '../BrandLogo'
import { useTheme } from '../../context/ThemeContext'

const AdminNavbar = () => {
    const { user } = useUser()
    const { isDark, toggleTheme } = useTheme()

    return (
        <div className='flex items-center justify-between px-6 md:px-10 h-16 bg-white dark:bg-[#0a0a0a] border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40 transition-colors duration-300'>
            <Link to='/' className='flex items-center'>
                <BrandLogo />
            </Link>

            <div className='flex items-center gap-3'>
                <button
                    type='button'
                    onClick={toggleTheme}
                    aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                    className='flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:border-primary/40 transition cursor-pointer text-xs font-semibold'
                >
                    {isDark ? (
                        <>
                            <Sun className='w-4 h-4 text-amber-400' />
                            <span className='hidden sm:inline'>Light</span>
                        </>
                    ) : (
                        <>
                            <Moon className='w-4 h-4 text-gray-700' />
                            <span className='hidden sm:inline'>Dark</span>
                        </>
                    )}
                </button>

                <Link
                    to='/'
                    className='flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition'
                >
                    <ArrowLeft className='w-4 h-4' />
                    Back to Site
                </Link>
                {user && <UserButton />}
            </div>
        </div>
    )
}

export default AdminNavbar
