import React, { useState } from "react"
import MovieCard from '../component/MovieCard'
import BlurCircle from '../component/BlurCircle'
import { useAppContext } from '../context/AppContext'
import { Search } from 'lucide-react'

const Movie = () => {
  const { shows } = useAppContext()
  const [query, setQuery] = useState('')

  const filteredShows = query.trim()
    ? shows.filter((m) =>
        m.title?.toLowerCase().includes(query.toLowerCase()) ||
        m.genres?.some((g) => g.name?.toLowerCase().includes(query.toLowerCase()))
      )
    : shows

  return (
    <div className='pt-28 pb-16 px-6 md:px-16 lg:px-24 xl:px-44 min-h-[70vh] bg-white dark:bg-[#050505] text-gray-900 dark:text-white transition-colors duration-300'>
      <div className='relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-gray-200 dark:border-gray-800 mb-8'>
        <BlurCircle top='-20px' right='80px' />
        <h1 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white'>Now Showing</h1>

        <div className='flex items-center gap-2 bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 focus-within:border-primary rounded-full px-4 py-2 w-full sm:w-72'>
          <Search className='w-4 h-4 text-gray-400 shrink-0' />
          <input
            type='text'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search movies or genres...'
            className='bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none w-full'
          />
        </div>
      </div>

      {filteredShows.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center'>
          {filteredShows.map((movie) => (
            <MovieCard key={movie._id || movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className='text-center py-20 text-gray-500 dark:text-gray-400'>
          No movies available matching "{query}".
        </div>
      )}
    </div>
  )
}

export default Movie
