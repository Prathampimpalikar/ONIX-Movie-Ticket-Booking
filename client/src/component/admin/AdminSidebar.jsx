import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, PlusSquare, List, ListChecks } from 'lucide-react'
import { useUser } from '@clerk/clerk-react'
import { assets } from '../../assets/assets'

const AdminSidebar = () => {
    const { user } = useUser()

    const adminNavlinks = [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Add Shows', path: '/admin/add-shows', icon: PlusSquare },
        { name: 'List Shows', path: '/admin/list-shows', icon: List },
        { name: 'List Bookings', path: '/admin/list-bookings', icon: ListChecks },
    ]

    return (
        <div className='h-[calc(100vh-64px)] md:flex flex-col items-center pt-8 max-w-16 md:max-w-60 w-full bg-white dark:bg-[#0a0a0a] border-r border-gray-200 dark:border-gray-800 text-sm shrink-0 sticky top-16 transition-colors duration-300'>
            <img
                className='h-10 md:h-14 w-10 md:w-14 rounded-full mx-auto object-cover border-2 border-primary/20 shadow-sm'
                src={user?.imageUrl || assets.profile}
                alt='Admin profile'
            />
            <p className='mt-2.5 text-sm font-semibold text-gray-900 dark:text-white max-md:hidden px-3 text-center truncate w-full'>
                {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Admin User' : 'ONIX Admin'}
            </p>
            <span className='text-[11px] text-primary font-medium bg-rose-50 dark:bg-primary/15 border border-rose-200 dark:border-primary/30 px-2.5 py-0.5 rounded-full mt-1 max-md:hidden'>
                Administrator
            </span>

            <div className='w-full mt-6 space-y-1'>
                {adminNavlinks.map((link) => {
                    const Icon = link.icon
                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/admin'}
                            className={({ isActive }) =>
                                `relative flex items-center max-md:justify-center gap-3 w-full py-3 md:pl-8 transition-colors ${
                                    isActive
                                        ? 'bg-rose-50 dark:bg-primary/15 text-primary font-semibold'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon className='w-5 h-5 shrink-0' />
                                    <p className='max-md:hidden'>{link.name}</p>
                                    {isActive && (
                                        <span className='w-1.5 h-8 rounded-l bg-primary right-0 absolute' />
                                    )}
                                </>
                            )}
                        </NavLink>
                    )
                })}
            </div>
        </div>
    )
}

export default AdminSidebar
