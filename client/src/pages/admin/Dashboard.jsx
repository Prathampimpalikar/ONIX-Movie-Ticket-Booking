import React, { useEffect, useState, useCallback } from 'react'
import { ChartLine, IndianRupee, PlayCircle, Star, Trash2, Users } from 'lucide-react'
import Title from '../../component/admin/Title'
import BlurCircle from '../../component/BlurCircle'
import Loading from '../../component/Loading'
import { dummyDashboardData } from '../../assets/assets'
import { dateFormat } from '../../lib/dateFormat'
import { useAppContext } from '../../context/AppContext'
import { useBookings } from '../../context/BookingsContext'

const Dashboard = () => {
    const { apiBaseUrl, getToken, user, customShows, deleteLocalShow, resolveImageUrl } = useAppContext()
    const { bookings } = useBookings()

    const [dashboardData, setDashboardData] = useState({
        totalBookings: 0,
        totalRevenue: 0,
        activeShows: [],
        totalUser: 0,
    })
    const [loading, setLoading] = useState(true)

    const loadDashboardData = useCallback(async () => {
        if (apiBaseUrl && user) {
            try {
                const token = await getToken()
                const res = await fetch(`${apiBaseUrl}/api/admin/dashboard`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await res.json()
                if (data.success && data.dashboardData) {
                    setDashboardData(data.dashboardData)
                    setLoading(false)
                    return
                }
            } catch {
                // Fall back to local/dummy dashboard data
            }
        }

        const localRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0)
        setDashboardData({
            totalBookings: dummyDashboardData.totalBookings + bookings.length,
            totalRevenue: dummyDashboardData.totalRevenue + localRevenue,
            activeShows: customShows,
            totalUser: dummyDashboardData.totalUser,
        })
        setLoading(false)
    }, [apiBaseUrl, user, getToken, bookings, customShows])

    useEffect(() => {
        loadDashboardData()
    }, [loadDashboardData])

    const dashboardCards = [
        { title: 'Total Bookings', value: dashboardData.totalBookings || 0, icon: ChartLine },
        { title: 'Total Revenue', value: `₹${(dashboardData.totalRevenue || 0).toLocaleString('en-IN')}`, icon: IndianRupee },
        { title: 'Active Shows', value: dashboardData.activeShows?.length || 0, icon: PlayCircle },
        { title: 'Total Users', value: dashboardData.totalUser || 0, icon: Users },
    ]

    if (loading) return <Loading />

    return (
        <div className='relative'>
            <Title text1='Admin' text2='Dashboard' />

            <div className='relative flex flex-wrap gap-4 mt-6'>
                <BlurCircle top='-60px' left='0px' />
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full'>
                    {dashboardCards.map((card, index) => {
                        const Icon = card.icon
                        return (
                            <div
                                key={index}
                                className='flex items-center justify-between px-5 py-4 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-md transition'
                            >
                                <div>
                                    <h2 className='text-sm text-gray-500 dark:text-gray-400 font-medium'>{card.title}</h2>
                                    <p className='text-2xl font-bold text-gray-900 dark:text-white mt-1'>{card.value}</p>
                                </div>
                                <div className='w-11 h-11 rounded-xl bg-rose-50 dark:bg-primary/15 border border-rose-100 dark:border-primary/30 flex items-center justify-center text-primary'>
                                    <Icon className='w-5 h-5' />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            <h2 className='mt-10 text-lg font-semibold text-gray-900 dark:text-white'>Active Shows</h2>
            <div className='relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4'>
                <BlurCircle top='40px' right='0px' />
                {dashboardData.activeShows.map((show) => (
                    <div
                        key={show._id}
                        className='rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col justify-between'
                    >
                        <div>
                            <div className='relative h-56 bg-gray-100 dark:bg-gray-800'>
                                <img
                                    src={resolveImageUrl(show.movie?.poster_path || show.movie?.backdrop_path)}
                                    alt={show.movie?.title || 'Movie'}
                                    className='h-full w-full object-cover'
                                />
                                {String(show._id).startsWith('local-') && (
                                    <button
                                        onClick={() => deleteLocalShow(show._id)}
                                        title='Remove show'
                                        className='absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 dark:bg-black/70 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white transition shadow-sm cursor-pointer'
                                    >
                                        <Trash2 className='w-4 h-4' />
                                    </button>
                                )}
                            </div>
                            <p className='font-semibold text-gray-900 dark:text-white px-4 pt-3 truncate'>
                                {show.movie?.title || 'Untitled Movie'}
                            </p>
                        </div>

                        <div className='px-4 pb-4 pt-2'>
                            <div className='flex items-center justify-between'>
                                <p className='text-lg font-bold text-gray-900 dark:text-white'>₹{show.showPrice}</p>
                                <p className='flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300 font-medium'>
                                    <Star className='w-4 h-4 text-primary fill-primary' />
                                    {Number(show.movie?.vote_average || 0).toFixed(1)}
                                </p>
                            </div>
                            <p className='text-xs text-gray-500 dark:text-gray-400 mt-1.5'>
                                {dateFormat(show.showDateTime)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Dashboard
