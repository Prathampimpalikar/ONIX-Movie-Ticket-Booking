import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import { CalendarIcon, ClockIcon, ArrowRight, Ticket, Play, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import _ReactPlayer from 'react-player'

const ReactPlayer = typeof _ReactPlayer === 'function' ? _ReactPlayer : (_ReactPlayer?.default || _ReactPlayer)

const heroMovies = [
    {
        id: 'spiderman',
        title: 'Spider-Man:',
        subtitle: 'Brand New Day',
        titleGradient: 'from-red-600 via-rose-600 to-red-500 dark:from-red-500 dark:via-rose-500 dark:to-red-400',
        subGradient: 'from-gray-900 via-gray-800 to-gray-700 dark:from-amber-300 dark:via-yellow-400 dark:to-orange-400',
        genre: 'Action | Adventure | Sci-Fi',
        year: '2026',
        duration: '2h 48m',
        videoUrl: 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
        bgImage: assets.originalSpiderMan,
        isPortrait: true,
        imgClass: 'object-contain',
        canBookTickets: true,
        buttonText: 'Buy Tickets',
        status: 'In Theaters',
        targetRoute: '/movie/spiderman-brand-new-day'
    },
    {
        id: 'doomsday',
        title: 'Avengers:',
        subtitle: 'Doomsday',
        titleGradient: 'from-red-600 via-rose-600 to-red-500 dark:from-red-500 dark:via-rose-500 dark:to-red-400',
        subGradient: 'from-emerald-700 via-teal-600 to-emerald-600 dark:from-emerald-400 dark:via-teal-300 dark:to-green-400',
        genre: 'Action | Adventure | Sci-Fi',
        year: '2026',
        duration: '2h 45m',
        videoUrl: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
        bgImage: assets.avengersBg,
        isPortrait: false,
        imgClass: 'object-cover object-top',
        canBookTickets: false,
        buttonText: 'Explore Movies',
        status: 'Coming Soon',
        targetRoute: '/movie'
    }
]

const HeroSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [showTrailer, setShowTrailer] = useState(false)
    const navigate = useNavigate()

    const currentHero = heroMovies[currentIndex]

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % heroMovies.length)
        }, 15000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className='relative w-full bg-gradient-to-br from-white via-rose-50/35 to-gray-50 dark:from-[#050505] dark:via-[#0d0d10] dark:to-[#050505] text-gray-900 dark:text-white pt-28 pb-16 md:pt-32 md:pb-20 px-6 md:px-16 lg:px-24 xl:px-36 border-b border-gray-100 dark:border-white/10 overflow-hidden transition-colors duration-300'>
            <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12'>
                {/* Left Content Container */}
                <div className='lg:col-span-5 flex flex-col items-start gap-4 z-10'>
                    <div className='flex items-center gap-3'>
                        <div className='bg-gray-900 dark:bg-transparent px-3 py-1.5 dark:p-0 rounded-lg shadow-sm dark:shadow-none'>
                            <img src={assets.marvelLogo} alt="Marvel Studios" className="max-h-7 lg:h-9" />
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                            currentHero.canBookTickets
                                ? 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30'
                                : 'bg-amber-50 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30'
                        }`}>
                            ● {currentHero.status}
                        </span>
                    </div>

                    <h1 className='text-4xl sm:text-5xl xl:text-[58px] font-extrabold leading-[1.1] tracking-tight'>
                        <span className={`bg-gradient-to-r ${currentHero.titleGradient} bg-clip-text text-transparent`}>
                            {currentHero.title}
                        </span>
                        <br />
                        <span className={`bg-gradient-to-r ${currentHero.subGradient} bg-clip-text text-transparent`}>
                            {currentHero.subtitle}
                        </span>
                    </h1>

                    <div className='flex flex-wrap items-center gap-2.5 text-gray-700 dark:text-gray-200 text-xs sm:text-sm font-medium mt-1'>
                        <span className='bg-white dark:bg-white/10 px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-white/15 shadow-xs'>
                            {currentHero.genre}
                        </span>
                        <div className='flex items-center gap-1.5 bg-white dark:bg-white/10 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/15 shadow-xs'>
                            <CalendarIcon className='w-4 h-4 text-primary' />
                            <span>{currentHero.year}</span>
                        </div>
                        <div className='flex items-center gap-1.5 bg-white dark:bg-white/10 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/15 shadow-xs'>
                            <ClockIcon className='w-4 h-4 text-primary' />
                            <span>{currentHero.duration}</span>
                        </div>
                    </div>

                    <div className='flex flex-wrap items-center gap-3.5 mt-3'>
                        <button
                            onClick={() => {
                                navigate(currentHero.targetRoute)
                                window.scrollTo(0, 0)
                            }}
                            className='flex items-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-dull text-white rounded-full font-semibold text-sm transition cursor-pointer shadow-lg shadow-primary/25 hover:scale-105 active:scale-95 duration-200'
                        >
                            {currentHero.canBookTickets ? (
                                <>
                                    <Ticket className='w-4 h-4' /> Buy Tickets
                                </>
                            ) : (
                                <>
                                    Explore Movies <ArrowRight className='w-4 h-4' />
                                </>
                            )}
                        </button>

                        <button
                            onClick={() => setShowTrailer(true)}
                            className='flex items-center gap-2 px-6 py-3.5 bg-white dark:bg-white/10 hover:bg-gray-50 dark:hover:bg-white/20 border border-gray-300 dark:border-white/15 text-gray-900 dark:text-white rounded-full font-medium text-sm transition-all duration-200 cursor-pointer shadow-sm hover:scale-105 active:scale-95'
                        >
                            <Play className='w-4 h-4 fill-primary text-primary dark:fill-white dark:text-white' />
                            Watch Trailer
                        </button>
                    </div>

                    {/* Hero Carousel Navigation Indicators */}
                    <div className='flex items-center gap-3 mt-4'>
                        {heroMovies.map((movie, index) => (
                            <button
                                key={movie.id}
                                onClick={() => setCurrentIndex(index)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition-all duration-300 cursor-pointer ${
                                    currentIndex === index
                                        ? 'bg-white dark:bg-white/15 border-primary/40 dark:border-white/30 text-gray-900 dark:text-white shadow-md scale-105'
                                        : 'bg-white/75 dark:bg-black/40 border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-white/25'
                                }`}
                            >
                                <span className={`w-2 h-2 rounded-full ${currentIndex === index ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`} />
                                {movie.id === 'spiderman' ? 'Spider-Man' : 'Doomsday'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Showcase Card - Full Aspect Ratio, Crisp & Uncropped */}
                <div className='lg:col-span-7 w-full'>
                    <div className='relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl shadow-gray-300/60 dark:shadow-black/60 border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-neutral-900 group'>
                        {currentHero.isPortrait && (
                            <img
                                src={currentHero.bgImage}
                                alt=''
                                aria-hidden='true'
                                className='absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-70'
                            />
                        )}
                        <img
                            key={currentHero.id}
                            src={currentHero.bgImage}
                            alt={`${currentHero.title} ${currentHero.subtitle}`}
                            className={`relative z-10 w-full h-full ${currentHero.imgClass} transition-transform duration-700 group-hover:scale-[1.02]`}
                        />

                        <div className='absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 via-black/15 to-transparent pointer-events-none z-20' />

                        <button
                            onClick={() => setShowTrailer(true)}
                            aria-label='Play Trailer'
                            className='absolute bottom-4 right-4 z-30 flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-neutral-900/90 hover:bg-white dark:hover:bg-neutral-900 text-gray-900 dark:text-white text-xs font-semibold shadow-lg transition cursor-pointer hover:scale-105 border border-transparent dark:border-white/15'
                        >
                            <Play className='w-3.5 h-3.5 fill-primary text-primary' />
                            Preview Trailer
                        </button>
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
                            <p className='font-semibold text-sm text-gray-900 dark:text-white'>
                                {currentHero.title} {currentHero.subtitle} — Official Trailer
                            </p>
                            <button
                                onClick={() => setShowTrailer(false)}
                                className='p-1.5 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-gray-200 transition cursor-pointer'
                            >
                                <X className='w-5 h-5' />
                            </button>
                        </div>
                        <div className='aspect-video w-full bg-black'>
                            <ReactPlayer
                                url={currentHero.videoUrl}
                                controls={true}
                                playing={true}
                                width='100%'
                                height='100%'
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default HeroSection
