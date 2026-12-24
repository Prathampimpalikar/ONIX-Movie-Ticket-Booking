import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminNavbar from '../../component/admin/AdminNavbar'
import AdminSidebar from '../../component/admin/AdminSidebar'
import Loading from '../../component/Loading'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {
    const { loadingAdmin } = useAppContext()

    if (loadingAdmin) {
        return <Loading />
    }

    return (
        <div className='min-h-screen bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white flex flex-col transition-colors duration-300'>
            <AdminNavbar />
            <div className='flex flex-1'>
                <AdminSidebar />
                <div className='flex-1 px-4 py-8 md:px-10 min-w-0 overflow-y-auto'>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default Layout
