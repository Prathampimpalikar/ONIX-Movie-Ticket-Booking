import React, { useEffect, useState, useCallback } from 'react'
import Title from '../../component/admin/Title'
import Loading from '../../component/Loading'
import { dummyBookingData } from '../../assets/assets'
import { dateFormat } from '../../lib/dateFormat'
import { useAppContext } from '../../context/AppContext'
import { useBookings } from '../../context/BookingsContext'

const ListBookings = () => {
    const { apiBaseUrl, getToken, user } = useAppContext()
    const { bookings: localBookings } = useBookings()

    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    const getAllBookings = useCallback(async () => {
        if (apiBaseUrl && user) {
            try {
                const token = await getToken()
                const res = await fetch(`${apiBaseUrl}/api/admin/all-bookings`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await res.json()
                if (data.success && Array.isArray(data.bookings)) {
                    setBookings(data.bookings)
                    setLoading(false)
                    return
                }
            } catch {
                // Fall back to local + dummy bookings
            }
        }

        const formattedLocal = localBookings.map((b) => ({
            _id: b.id,
            user: { name: b.userName || b.userEmail || 'ONIX Guest' },
            show: {
                movie: { title: b.movieTitle },
                showDateTime: `${b.showDate} ${b.showTime}`,
            },
            bookedSeats: b.seats || [],
            amount: b.totalAmount || 0,
            isPaid: b.isPaid !== false,
        }))

        setBookings([...formattedLocal, ...dummyBookingData])
        setLoading(false)
    }, [apiBaseUrl, user, getToken, localBookings])

    useEffect(() => {
        getAllBookings()
    }, [getAllBookings])

    if (loading) return <Loading />

    return (
        <div>
            <Title text1='List' text2='Bookings' />
            <div className='max-w-5xl mt-6 overflow-x-auto bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm'>
                <table className='w-full border-collapse text-left'>
                    <thead>
                        <tr className='bg-rose-50/70 dark:bg-primary/15 border-b border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white text-sm'>
                            <th className='p-4 font-semibold'>User Name</th>
                            <th className='p-4 font-semibold'>Movie Name</th>
                            <th className='p-4 font-semibold'>Show Time</th>
                            <th className='p-4 font-semibold'>Seats</th>
                            <th className='p-4 font-semibold'>Amount</th>
                            <th className='p-4 font-semibold'>Status</th>
                        </tr>
                    </thead>
                    <tbody className='text-sm text-gray-700 dark:text-gray-300 divide-y divide-gray-100 dark:divide-gray-800'>
                        {bookings.map((item, index) => (
                            <tr key={`${item._id}-${index}`} className='hover:bg-gray-50 dark:hover:bg-white/5 transition'>
                                <td className='p-4 font-medium text-gray-900 dark:text-white'>
                                    {item.user?.name || 'Guest'}
                                </td>
                                <td className='p-4'>{item.show?.movie?.title || 'Movie'}</td>
                                <td className='p-4 text-gray-600 dark:text-gray-400'>
                                    {item.show?.showDateTime && !isNaN(new Date(item.show.showDateTime).getTime())
                                        ? dateFormat(item.show.showDateTime)
                                        : item.show?.showDateTime}
                                </td>
                                <td className='p-4 font-medium text-gray-800 dark:text-gray-200'>
                                    {Array.isArray(item.bookedSeats)
                                        ? item.bookedSeats.join(', ')
                                        : Object.values(item.bookedSeats || {}).join(', ')}
                                </td>
                                <td className='p-4 font-semibold text-gray-900 dark:text-white'>
                                    ₹{Number(item.amount || 0).toFixed(2)}
                                </td>
                                <td className='p-4'>
                                    <span
                                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                            item.isPaid
                                                ? 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30'
                                                : 'bg-amber-50 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30'
                                        }`}
                                    >
                                        {item.isPaid ? 'Paid' : 'Pending'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ListBookings
