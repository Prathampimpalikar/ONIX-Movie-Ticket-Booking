import React, { useEffect, useState, useCallback } from 'react'
import { CheckIcon, DeleteIcon, StarIcon } from 'lucide-react'
import Title from '../../component/admin/Title'
import Loading from '../../component/Loading'
import { dummyShowsData } from '../../assets/assets'
import { kConverter } from '../../lib/kConverter'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AddShows = () => {
    const { apiBaseUrl, getToken, user, addLocalShows, resolveImageUrl } = useAppContext()

    const [nowPlayingMovies, setNowPlayingMovies] = useState([])
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [dateTimeSelection, setDateTimeSelection] = useState({})
    const [dateTimeInput, setDateTimeInput] = useState('')
    const [showPrice, setShowPrice] = useState('')
    const [addingShow, setAddingShow] = useState(false)

    const fetchNowPlayingMovies = useCallback(async () => {
        if (apiBaseUrl && user) {
            try {
                const token = await getToken()
                const res = await fetch(`${apiBaseUrl}/api/show/now-playing`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await res.json()
                if (data.success && Array.isArray(data.movies) && data.movies.length > 0) {
                    setNowPlayingMovies(data.movies)
                    return
                }
            } catch {
                // Fall back to local dummyShowsData
            }
        }
        setNowPlayingMovies(dummyShowsData)
    }, [apiBaseUrl, user, getToken])

    useEffect(() => {
        fetchNowPlayingMovies()
    }, [fetchNowPlayingMovies])

    const handleDateTimeAdd = () => {
        if (!dateTimeInput) {
            toast.error('Please pick a date and time first')
            return
        }
        const [date, time] = dateTimeInput.split('T')
        if (!date || !time) return

        setDateTimeSelection((prev) => {
            const times = prev[date] || []
            if (!times.includes(time)) {
                return { ...prev, [date]: [...times, time] }
            }
            return prev
        })
        setDateTimeInput('')
    }

    const handleRemoveTime = (date, time) => {
        setDateTimeSelection((prev) => {
            const filteredTimes = (prev[date] || []).filter((t) => t !== time)
            if (filteredTimes.length === 0) {
                const { [date]: _, ...rest } = prev
                return rest
            }
            return { ...prev, [date]: filteredTimes }
        })
    }

    const handleSubmit = async () => {
        if (!selectedMovie || Object.keys(dateTimeSelection).length === 0 || !showPrice) {
            toast.error('Please select a movie, enter a show price, and add at least one date & time')
            return
        }

        setAddingShow(true)
        try {
            const movieObj = nowPlayingMovies.find(
                (m) => String(m._id || m.id) === String(selectedMovie)
            )
            const showsInput = Object.entries(dateTimeSelection).map(([date, times]) => ({
                date,
                time: times,
            }))

            if (apiBaseUrl && user) {
                try {
                    const token = await getToken()
                    const res = await fetch(`${apiBaseUrl}/api/show/add`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                            movieId: selectedMovie,
                            showsInput,
                            showPrice: Number(showPrice),
                            movieData: movieObj,
                        }),
                    })
                    const data = await res.json()
                    if (data.success) {
                        toast.success(data.message || 'Show added successfully!')
                        setSelectedMovie(null)
                        setDateTimeSelection({})
                        setShowPrice('')
                        setAddingShow(false)
                        return
                    }
                } catch {
                    // Fall back to local add
                }
            }

            const entries = Object.entries(dateTimeSelection).map(([date, times]) => ({
                date,
                times,
            }))
            addLocalShows(movieObj, entries, showPrice)
            toast.success(`Show added for "${movieObj?.title}"!`)
            setSelectedMovie(null)
            setDateTimeSelection({})
            setShowPrice('')
        } catch (err) {
            toast.error('Error adding show')
            console.error(err)
        } finally {
            setAddingShow(false)
        }
    }

    if (nowPlayingMovies.length === 0) return <Loading />

    return (
        <div>
            <Title text1='Add' text2='Shows' />

            <p className='mt-8 text-base font-semibold text-gray-800 dark:text-gray-200'>Now Playing Movies</p>
            <div className='overflow-x-auto pb-4 mt-3'>
                <div className='flex flex-wrap gap-4 w-max'>
                    {nowPlayingMovies.map((movie) => {
                        const movieId = movie._id || movie.id
                        const isSelected = String(selectedMovie) === String(movieId)
                        return (
                            <div
                                key={movieId}
                                onClick={() => setSelectedMovie(isSelected ? null : movieId)}
                                className={`relative max-w-44 cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border transition duration-300 shadow-sm hover:-translate-y-1 ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/30 shadow-md'
                                        : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                                }`}
                            >
                                <div className='relative overflow-hidden h-56 bg-gray-100 dark:bg-gray-800'>
                                    <img
                                        src={resolveImageUrl(movie.poster_path)}
                                        alt={movie.title}
                                        className='w-full h-full object-cover'
                                    />
                                    <div className='text-xs flex items-center justify-between px-2.5 py-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent w-full absolute bottom-0 left-0 text-white'>
                                        <p className='flex items-center gap-1'>
                                            <StarIcon className='w-3.5 h-3.5 text-primary fill-primary' />
                                            {Number(movie.vote_average || 0).toFixed(1)}
                                        </p>
                                        <p className='text-gray-200'>{kConverter(movie.vote_count)} Votes</p>
                                    </div>
                                </div>

                                {isSelected && (
                                    <div className='absolute top-2.5 right-2.5 flex items-center justify-center bg-primary h-6 w-6 rounded-full shadow'>
                                        <CheckIcon className='w-4 h-4 text-white' strokeWidth={2.5} />
                                    </div>
                                )}

                                <div className='p-2.5'>
                                    <p className='font-semibold text-sm text-gray-900 dark:text-white truncate'>{movie.title}</p>
                                    <p className='text-gray-500 dark:text-gray-400 text-xs mt-0.5'>{movie.release_date}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Show Price Input */}
            <div className='mt-8 max-w-md'>
                <label className='block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2'>Show Price</label>
                <div className='flex items-center gap-2 bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 focus-within:border-primary px-3.5 py-2.5 rounded-xl shadow-xs'>
                    <span className='text-gray-500 dark:text-gray-400 font-semibold text-sm'>₹</span>
                    <input
                        min={1}
                        type='number'
                        value={showPrice}
                        onChange={(e) => setShowPrice(e.target.value)}
                        placeholder='Enter ticket price (e.g. 250)'
                        className='outline-none bg-transparent text-gray-900 dark:text-white text-sm w-full'
                    />
                </div>
            </div>

            {/* Date & Time Selection */}
            <div className='mt-6 max-w-lg'>
                <label className='block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2'>
                    Select Date and Time
                </label>
                <div className='flex flex-wrap items-center gap-3 bg-white dark:bg-neutral-900 border border-gray-300 dark:border-gray-700 p-2 rounded-xl shadow-xs'>
                    <input
                        type='datetime-local'
                        value={dateTimeInput}
                        onChange={(e) => setDateTimeInput(e.target.value)}
                        className='outline-none bg-transparent text-gray-900 dark:text-white text-sm flex-1 px-2 py-1'
                    />
                    <button
                        type='button'
                        onClick={handleDateTimeAdd}
                        className='bg-primary text-white px-4 py-2 text-sm font-medium rounded-lg hover:bg-primary-dull transition cursor-pointer'
                    >
                        Add Time
                    </button>
                </div>
            </div>

            {/* Display Selected Date-Time Slots */}
            {Object.keys(dateTimeSelection).length > 0 && (
                <div className='mt-6 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 max-w-lg shadow-xs'>
                    <h2 className='text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3'>Selected Date-Time Slots</h2>
                    <ul className='space-y-3'>
                        {Object.entries(dateTimeSelection).map(([date, times]) => (
                            <li key={date}>
                                <div className='text-xs font-semibold text-gray-600 dark:text-gray-400'>{date}</div>
                                <div className='flex flex-wrap gap-2 mt-1.5'>
                                    {times.map((time) => (
                                        <div
                                            key={time}
                                            className='border border-primary/40 bg-rose-50 dark:bg-primary/15 text-gray-900 dark:text-white px-3 py-1 flex items-center gap-2 rounded-lg text-xs font-medium'
                                        >
                                            <span>{time}</span>
                                            <DeleteIcon
                                                onClick={() => handleRemoveTime(date, time)}
                                                className='w-4 h-4 text-red-600 dark:text-red-400 hover:text-red-800 cursor-pointer'
                                            />
                                        </div>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <button
                type='button'
                onClick={handleSubmit}
                disabled={addingShow}
                className='bg-primary text-white px-8 py-3 mt-6 rounded-full text-sm font-semibold hover:bg-primary-dull transition shadow-md shadow-primary/25 cursor-pointer disabled:opacity-60'
            >
                {addingShow ? 'Adding Show...' : 'Add Show'}
            </button>
        </div>
    )
}

export default AddShows
