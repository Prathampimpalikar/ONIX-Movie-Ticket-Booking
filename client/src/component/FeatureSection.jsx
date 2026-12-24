import React from 'react'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import BlurCircle from './BlurCircle'
import MovieCard from './MovieCard'
import { useAppContext } from '../context/AppContext'

const FeatureSection = () => {
    const navigate = useNavigate()
    const { shows } = useAppContext()

    return (
        <div className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden'>
            <div className='relative flex items-center justify-between pt-20 pb-10'>
                <BlurCircle top='0' right='80px' />
                <p className='text-gray-900 dark:text-white font-semibold text-xl'>Now Showing</p>
                <button
                    onClick={() => { navigate('/movie'); window.scrollTo(0, 0) }}
                    className='group flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-white font-medium cursor-pointer transition'
                >
                    View All
                    <ArrowRight className='group-hover:translate-x-0.5 transition w-4 h-4' />
                </button>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center'>
                {shows.slice(0, 4).map((show) => (
                    <MovieCard key={show._id || show.id} movie={show} />
                ))}
            </div>
            <div className='flex justify-center mt-12'>
                <button
                    onClick={() => { navigate('/movie'); window.scrollTo(0, 0) }}
                    className='px-10 py-2.5 text-sm bg-primary hover:bg-primary-dull text-white transition rounded-full font-medium cursor-pointer shadow-sm'
                >
                    Show More
                </button>
            </div>
        </div>
    )
}

export default FeatureSection
