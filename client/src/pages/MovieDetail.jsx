import React, { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Star, Play, Heart, ArrowRight, ChevronLeft, ChevronRight, X, Clock, Calendar } from 'lucide-react'
import { dummyTrailers } from '../assets/assets'
import MovieCard from '../component/MovieCard'
import BlurCircle from '../component/BlurCircle'
import timeformat from '../lib/timeformat'
import { useFavorites } from '../context/FavoritesContext'
import { useAppContext } from '../context/AppContext'
import _ReactPlayer from 'react-player'

const ReactPlayer = typeof _ReactPlayer === 'function' ? _ReactPlayer : (_ReactPlayer?.default || _ReactPlayer)

const MovieDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { isFavorite, toggleFavorite } = useFavorites()
    const { shows, resolveImageUrl } = useAppContext()
    const dateSectionRef = useRef(null)

    const movie = shows.find((m) => String(m._id || m.id) === String(id)) || shows[0]
    const isFav = isFavorite(movie?._id || movie?.id)

    const [showTrailer, setShowTrailer] = useState(false)
    const [trailerUrl, setTrailerUrl] = useState('')
    const [dateList, setDateList] = useState([])
    const [selectedDate, setSelectedDate] = useState(null)
    const [dateStartIndex, setDateStartIndex] = useState(0)

    useEffect(() => {
        window.scrollTo(0, 0)

        const dates = []
        const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        for (let i = 0; i < 14; i++) {
            const d = new Date()
            d.setDate(d.getDate() + i)
            dates.push({
                day: daysOfWeek[d.getDay()],
                date: d.getDate(),
                fullDate: d.toISOString().split('T')[0]
            })
        }
        setDateList(dates)
        setSelectedDate(dates[1] || dates[0])

        if (movie?.trailer_url) {
            setTrailerUrl(movie.trailer_url)
        } else {
            const matchingTrailer = dummyTrailers.find((t) =>
                t.title?.toLowerCase().includes(movie?.title?.toLowerCase() || '')
            ) || dummyTrailers[0]
            setTrailerUrl(matchingTrailer?.videoUrl || 'https://www.youtube.com/watch?v=JfVOs4VSpmA')
        }
    }, [id, movie?.title, movie?.trailer_url])

    if (!movie) return null

    const handleBuyTicketsClick = () => {
        dateSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const handleBookNow = () => {
        if (selectedDate) {
            navigate(`/movie/${movie._id || movie.id}/${selectedDate.fullDate}?time=${encodeURIComponent('05:00 PM')}`)
        }
    }

    const recommendedMovies = shows
        .filter((m) => String(m._id || m.id) !== String(movie._id || movie.id))
        .slice(0, 4)

    const visibleDates = dateList.slice(dateStartIndex, dateStartIndex + 6)

    const handlePrevDates = () => {
        if (dateStartIndex > 0) {
            setDateStartIndex(prev => Math.max(0, prev - 1))
        }
    }

    const handleNextDates = () => {
        if (dateStartIndex + 6 < dateList.length) {
            setDateStartIndex(prev => Math.min(dateList.length - 6, prev + 1))
        }
    }

    const formattedReleaseDate = movie.release_date
        ? new Date(movie.release_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
        : '2026'

    return (
        <div className='relative min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white pt-24 md:pt-28 pb-16 overflow-hidden transition-colors duration-300'>
            {/* Soft Background Backdrop Tint */}
            <div className='absolute top-0 left-0 w-full h-[520px] overflow-hidden -z-10 opacity-15 dark:opacity-30 pointer-events-none'>
                <img
                    src={resolveImageUrl(movie.backdrop_path || movie.poster_path)}
                    alt={movie.title}
                    referrerPolicy="no-referrer"
                    className='w-full h-full object-cover blur-2xl scale-110'
                />
                <div className='absolute inset-0 bg-gradient-to-b from-white/50 via-white/80 to-white dark:from-[#050505]/40 dark:via-[#050505]/80 dark:to-[#050505]' />
            </div>

            <div className='px-6 md:px-16 lg:px-24 xl:px-44 max-w-7xl mx-auto'>
                <BlurCircle top='80px' right='40px' />

                <div className='flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-14 pt-6'>
                    <div className='relative shrink-0 group'>
                        <img
                            src={resolveImageUrl(movie.poster_path || movie.backdrop_path)}
                            alt={movie.title}
                            referrerPolicy="no-referrer"
                            className='w-64 sm:w-72 md:w-80 h-[380px] sm:h-[420px] md:h-[450px] rounded-2xl shadow-xl object-cover object-top border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-gray-900'
                        />
                    </div>

                    <div className='flex-1 flex flex-col items-center md:items-start text-center md:text-left'>
                        <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-white'>
                            {movie.title}
                        </h1>

                        <div className='flex items-center gap-2 mt-3 text-sm md:text-base'>
                            <Star className='w-5 h-5 text-primary fill-primary' />
                            <span className='font-semibold text-gray-900 dark:text-white'>
                                {Number(movie.vote_average || 8.5).toFixed(1)} IMDb Rating
                            </span>
                        </div>

                        <p className='text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed mt-4 max-w-2xl'>
                            {movie.overview}
                        </p>

                        <div className='flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-5 text-xs md:text-sm text-gray-700 dark:text-gray-300'>
                            <span className='flex items-center gap-1.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-3.5 py-1.5 rounded-full font-medium'>
                                <Clock className='w-3.5 h-3.5 text-primary' />
                                {timeformat(movie.runtime || 120)}
                            </span>
                            <span className='bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-3.5 py-1.5 rounded-full font-medium'>
                                {movie.genres?.map(g => g.name).join(' | ') || 'Action | Adventure'}
                            </span>
                            <span className='flex items-center gap-1.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-3.5 py-1.5 rounded-full font-medium'>
                                <Calendar className='w-3.5 h-3.5 text-primary' />
                                {formattedReleaseDate}
                            </span>
                        </div>

                        <div className='flex flex-wrap items-center justify-center md:justify-start gap-4 mt-8'>
                            <button
                                onClick={() => setShowTrailer(true)}
                                className='flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/10 hover:bg-gray-50 dark:hover:bg-white/20 border border-gray-300 dark:border-white/15 text-gray-900 dark:text-white rounded-full font-medium text-sm transition-all duration-200 cursor-pointer shadow-sm hover:scale-105'
                            >
                                <Play className='w-4 h-4 fill-primary text-primary dark:fill-white dark:text-white' />
                                Watch Trailer
                            </button>

                            <button
                                onClick={handleBuyTicketsClick}
                                className='px-8 py-3 bg-primary hover:bg-primary-dull text-white rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer shadow-lg shadow-primary/25 hover:scale-105'
                            >
                                Buy Tickets
                            </button>

                            <button
                                onClick={() => toggleFavorite(movie)}
                                title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                                aria-label="Toggle Favorite"
                                className={`p-3 rounded-full border transition-all duration-200 cursor-pointer shadow-sm hover:scale-110 ${
                                    isFav
                                        ? 'bg-rose-50 dark:bg-primary/20 border-primary text-primary'
                                        : 'bg-white dark:bg-white/10 border-gray-300 dark:border-white/15 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary'
                                }`}
                            >
                                <Heart className={`w-5 h-5 transition-transform active:scale-125 ${isFav ? 'fill-primary' : ''}`} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Your Favorite Cast */}
                {movie.casts && movie.casts.length > 0 && (
                    <div className='mt-16 md:mt-20'>
                        <h2 className='text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6 text-left'>
                            Your Favorite Cast
                        </h2>
                        <div className='flex items-center gap-6 overflow-x-auto pb-4 no-scrollbar'>
                            {movie.casts.slice(0, 10).map((cast, index) => (
                                <div key={index} className='flex flex-col items-center shrink-0 group'>
                                    <div className='w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-700/60 group-hover:border-primary transition duration-300 shadow-sm bg-gray-100 dark:bg-gray-800'>
                                        <img
                                            src={resolveImageUrl(cast.profile_path)}
                                            alt={cast.name}
                                            referrerPolicy="no-referrer"
                                            onError={(e) => {
                                                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(cast.name)}&background=f3f4f6&color=111827&size=200`
                                            }}
                                            className='w-full h-full object-cover group-hover:scale-110 transition duration-300'
                                        />
                                    </div>
                                    <p className='text-xs md:text-sm font-semibold text-gray-900 dark:text-gray-200 mt-2 text-center truncate w-24'>
                                        {cast.name}
                                    </p>
                                    <p className='text-[11px] text-gray-500 dark:text-gray-400 text-center truncate w-24'>
                                        {cast.character || 'Star Cast'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Choose Date */}
                <div
                    ref={dateSectionRef}
                    className='mt-14 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-rose-50 via-white to-rose-50 dark:from-red-950/20 dark:via-neutral-900/80 dark:to-red-950/20 border border-rose-200 dark:border-red-900/30 shadow-md flex flex-col lg:flex-row items-center justify-between gap-8'
                >
                    <div className='flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto'>
                        <h3 className='text-xl font-bold text-gray-900 dark:text-white whitespace-nowrap'>
                            Choose Date
                        </h3>

                        <div className='flex items-center gap-3'>
                            <button
                                onClick={handlePrevDates}
                                disabled={dateStartIndex === 0}
                                className='p-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/80 text-gray-700 dark:text-gray-300 hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer shadow-xs'
                            >
                                <ChevronLeft className='w-5 h-5 text-primary' />
                            </button>

                            <div className='flex items-center gap-2.5 sm:gap-3 overflow-hidden'>
                                {visibleDates.map((item, index) => {
                                    const isSelected = selectedDate?.fullDate === item.fullDate
                                    return (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedDate(item)}
                                            className={`flex flex-col items-center justify-center w-14 h-16 sm:w-16 sm:h-20 rounded-xl transition-all duration-200 cursor-pointer ${
                                                isSelected
                                                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105 font-bold'
                                                    : 'bg-white dark:bg-black/40 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-primary dark:hover:border-gray-600'
                                            }`}
                                        >
                                            <span className='text-xs font-medium'>{item.day}</span>
                                            <span className='text-lg sm:text-xl font-bold mt-0.5'>{item.date}</span>
                                        </button>
                                    )
                                })}
                            </div>

                            <button
                                onClick={handleNextDates}
                                disabled={dateStartIndex + 6 >= dateList.length}
                                className='p-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/80 text-gray-700 dark:text-gray-300 hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer shadow-xs'
                            >
                                <ChevronRight className='w-5 h-5 text-primary' />
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleBookNow}
                        className='w-full sm:w-auto px-10 py-3.5 bg-primary hover:bg-primary-dull text-white rounded-full font-semibold text-base shadow-lg shadow-primary/25 hover:scale-105 transition-all duration-200 cursor-pointer text-center'
                    >
                        Book Now
                    </button>
                </div>

                {/* You May Also Like */}
                <div className='mt-16 md:mt-20'>
                    <div className='flex items-center justify-between pb-8'>
                        <h2 className='text-xl md:text-2xl font-bold text-gray-900 dark:text-white'>
                            You May Also Like
                        </h2>
                        <Link
                            to='/movie'
                            onClick={() => window.scrollTo(0, 0)}
                            className='group flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-white font-medium transition cursor-pointer'
                        >
                            View All
                            <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition duration-200' />
                        </Link>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center'>
                        {recommendedMovies.map((recMovie) => (
                            <MovieCard key={recMovie._id || recMovie.id} movie={recMovie} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Trailer Modal */}
            {showTrailer && (
                <div
                    className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4'
                    onClick={() => setShowTrailer(false)}
                >
                    <div
                        className='relative w-full max-w-4xl bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-gray-800'>
                            <p className='font-semibold text-sm text-gray-900 dark:text-white'>{movie.title} — Trailer</p>
                            <button
                                onClick={() => setShowTrailer(false)}
                                className='p-1.5 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white transition cursor-pointer'
                            >
                                <X className='w-5 h-5' />
                            </button>
                        </div>
                        <div className='aspect-video w-full bg-black'>
                            <ReactPlayer
                                url={trailerUrl}
                                controls={true}
                                playing={true}
                                width='100%'
                                height='100%'
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default MovieDetail
