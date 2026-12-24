import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, Heart } from 'lucide-react'
import timeformat from '../lib/timeformat'
import { useFavorites } from '../context/FavoritesContext'
import { useAppContext } from '../context/AppContext'

const MovieCard = ({ movie }) => {
    const navigate = useNavigate()
    const { isFavorite, toggleFavorite } = useFavorites()
    const { resolveImageUrl } = useAppContext()
    const isFav = isFavorite(movie?._id || movie?.id)

    return (
        <div className='flex flex-col justify-between p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 w-64'>
            <div className='relative'>
                <img
                    onClick={() => { navigate(`/movie/${movie._id || movie.id}`); window.scrollTo(0, 0) }}
                    src={resolveImageUrl(movie.backdrop_path || movie.poster_path)}
                    alt={movie.title}
                    className={`rounded-xl h-52 w-full object-cover cursor-pointer bg-gray-100 dark:bg-gray-800 ${
                        String(movie._id || movie.id) === 'spiderman-brand-new-day' ? 'object-right' : 'object-top'
                    }`}
                />
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(movie)
                    }}
                    title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                    aria-label="Toggle Favorite"
                    className='absolute top-2 right-2 p-2 rounded-full bg-white/90 dark:bg-black/65 backdrop-blur-sm hover:bg-white dark:hover:bg-black/85 transition-all duration-200 cursor-pointer shadow-md border border-gray-100 dark:border-white/10'
                >
                    <Heart className={`w-4 h-4 transition-transform active:scale-125 ${isFav ? 'fill-primary text-primary' : 'text-gray-700 dark:text-white hover:text-primary'}`} />
                </button>
            </div>

            <p className='font-semibold mt-3 truncate text-gray-900 dark:text-white'>{movie.title}</p>
            <p className='text-sm text-gray-500 dark:text-gray-400 mt-1'>
                {movie.release_date ? new Date(movie.release_date).getFullYear() : '2026'} • {movie.genres?.slice(0, 2).map(genre => genre.name).join(" | ")} • {timeformat(movie.runtime || 120)}
            </p>
            <div className='flex items-center justify-between mt-3 pt-2 border-t border-gray-100 dark:border-gray-800'>
                <button
                    onClick={() => { navigate(`/movie/${movie._id || movie.id}`); window.scrollTo(0, 0) }}
                    className='px-4 py-2 text-xs bg-primary hover:bg-primary-dull text-white transition rounded-full font-medium cursor-pointer shadow-xs'
                >
                    Buy Ticket
                </button>
                <p className='flex items-center gap-1 text-sm font-semibold text-gray-800 dark:text-gray-200'>
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    {Number(movie.vote_average || 0).toFixed(1)}
                </p>
            </div>
        </div>
    )
}

export default MovieCard
