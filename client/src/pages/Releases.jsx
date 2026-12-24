import React, { useState } from 'react'
import { Film, X } from 'lucide-react'
import MovieCard from '../component/MovieCard'
import BlurCircle from '../component/BlurCircle'
import { useAppContext } from '../context/AppContext'
import _ReactPlayer from 'react-player'

const ReactPlayer = typeof _ReactPlayer === 'function' ? _ReactPlayer : (_ReactPlayer?.default || _ReactPlayer)

const Releases = () => {
    const { shows } = useAppContext()
    const [selectedGenre, setSelectedGenre] = useState('All')
    const [selectedTrailer, setSelectedTrailer] = useState(null)

    const genres = ['All', 'Action', 'Adventure', 'Sci-Fi', 'Horror', 'Family', 'Thriller']

    const filteredMovies = selectedGenre === 'All'
        ? shows
        : shows.filter((m) =>
            m.genres?.some((g) => g.name?.toLowerCase().includes(selectedGenre.toLowerCase()))
        )

    return (
        <div className='relative min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white pt-28 md:pt-32 pb-24 px-6 md:px-16 lg:px-24 xl:px-36 max-w-7xl mx-auto transition-colors duration-300'>
            <BlurCircle top='80px' right='80px' />

            <div className='flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-200 dark:border-gray-800 mb-10'>
                <div>
                    <div className='flex items-center gap-3 mb-2'>
                        <Film className='w-8 h-8 text-primary' />
                        <h1 className='text-3xl md:text-4xl font-bold text-gray-900 dark:text-white'>New & Upcoming Releases</h1>
                    </div>
                    <p className='text-gray-500 dark:text-gray-400 text-sm md:text-base max-w-2xl'>
                        Browse the latest cinematic releases, upcoming blockbusters, and official trailer previews.
                    </p>
                </div>
            </div>

            <div className='flex items-center gap-2.5 overflow-x-auto pb-6 no-scrollbar mb-8'>
                {genres.map((genre) => (
                    <button
                        key={genre}
                        onClick={() => setSelectedGenre(genre)}
                        className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                            selectedGenre === genre
                                ? 'bg-primary text-white shadow-md shadow-primary/25 scale-105'
                                : 'bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700'
                        }`}
                    >
                        {genre}
                    </button>
                ))}
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center'>
                {filteredMovies.map((movie) => (
                    <MovieCard key={movie._id || movie.id} movie={movie} />
                ))}
            </div>

            {selectedTrailer && (
                <div
                    className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4'
                    onClick={() => setSelectedTrailer(null)}
                >
                    <div
                        className='relative w-full max-w-4xl bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='flex justify-end p-2 border-b border-gray-100 dark:border-gray-800'>
                            <button
                                onClick={() => setSelectedTrailer(null)}
                                className='p-1.5 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white transition cursor-pointer'
                            >
                                <X className='w-5 h-5' />
                            </button>
                        </div>
                        <div className='aspect-video w-full bg-black'>
                            <ReactPlayer
                                url={selectedTrailer}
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

export default Releases
