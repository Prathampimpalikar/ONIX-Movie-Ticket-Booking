import React, { useEffect, useState, useCallback } from 'react'
import Title from '../../component/admin/Title'
import Loading from '../../component/Loading'
import { dateFormat } from '../../lib/dateFormat'
import { useAppContext } from '../../context/AppContext'

const ListShows = () => {
    const { apiBaseUrl, getToken, user, customShows } = useAppContext()
    const [shows, setShows] = useState([])
    const [loading, setLoading] = useState(true)

    const getAllShows = useCallback(async () => {
        if (apiBaseUrl && user) {
            try {
                const token = await getToken()
                const res = await fetch(`${apiBaseUrl}/api/admin/all-shows`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await res.json()
                if (data.success && Array.isArray(data.shows)) {
                    setShows(data.shows)
                    setLoading(false)
                    return
                }
            } catch {
                // Fall back to local customShows
            }
        }
        setShows(customShows)
        setLoading(false)
    }, [apiBaseUrl, user, getToken, customShows])

    useEffect(() => {
        getAllShows()
    }, [getAllShows])

    if (loading) return <Loading />

    return (
        <div>
            <Title text1='List' text2='Shows' />
            <div className='max-w-5xl mt-6 overflow-x-auto bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm'>
                <table className='w-full border-collapse text-left'>
                    <thead>
                        <tr className='bg-rose-50/70 dark:bg-primary/15 border-b border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white text-sm'>
                            <th className='p-4 font-semibold'>Movie Name</th>
                            <th className='p-4 font-semibold'>Show Time</th>
                            <th className='p-4 font-semibold'>Total Bookings</th>
                            <th className='p-4 font-semibold'>Earnings</th>
                        </tr>
                    </thead>
                    <tbody className='text-sm text-gray-700 dark:text-gray-300 divide-y divide-gray-100 dark:divide-gray-800'>
                        {shows.map((show, index) => {
                            const occupiedCount = Object.keys(show.occupiedSeats || {}).length
                            const earnings = occupiedCount * Number(show.showPrice || 0)
                            return (
                                <tr key={show._id || index} className='hover:bg-gray-50 dark:hover:bg-white/5 transition'>
                                    <td className='p-4 font-medium text-gray-900 dark:text-white'>
                                        {show.movie?.title || 'Unknown Movie'}
                                    </td>
                                    <td className='p-4 text-gray-600 dark:text-gray-400'>{dateFormat(show.showDateTime)}</td>
                                    <td className='p-4'>{occupiedCount}</td>
                                    <td className='p-4 font-semibold text-emerald-600 dark:text-emerald-400'>
                                        ₹{earnings.toLocaleString('en-IN')}
                                    </td>
                                </tr>
                            )
                        })}
                        {shows.length === 0 && (
                            <tr>
                                <td colSpan={4} className='p-8 text-center text-gray-400'>
                                    No shows found. Add a show from the Add Shows tab.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ListShows
