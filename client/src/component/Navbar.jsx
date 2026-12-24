import React, { useState } from "react"
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, MenuIcon, Moon, SearchIcon, Sun, TicketPlus, XIcon } from "lucide-react"
import { useUser, UserButton, useClerk } from "@clerk/clerk-react"
import { useFavorites } from "../context/FavoritesContext"
import { useAppContext } from "../context/AppContext"
import { useTheme } from "../context/ThemeContext"
import BrandLogo from "./BrandLogo"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const { user } = useUser()
    const { openSignIn } = useClerk()
    const { favorites } = useFavorites()
    const { shows, resolveImageUrl } = useAppContext()
    const { isDark, toggleTheme } = useTheme()
    const navigate = useNavigate()

    const filteredMovies = searchQuery.trim()
        ? shows.filter((m) =>
              m.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
              m.genres?.some((g) => g.name?.toLowerCase().includes(searchQuery.toLowerCase()))
          )
        : shows.slice(0, 5)

    const navLinkClass = ({ isActive }) =>
        `transition-colors duration-200 ${
            isActive
                ? 'text-primary font-semibold'
                : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white'
        }`

    return (
        <>
            <div className='fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-16 lg:px-36 py-4 bg-white/85 dark:bg-[#050505]/85 backdrop-blur-md border-b border-gray-100 dark:border-white/10 transition-colors duration-300'>
                <Link to='/' onClick={() => window.scrollTo(0, 0)} className='flex items-center shrink-0'>
                    <BrandLogo />
                </Link>

                <div
                    className={`max-md:fixed max-md:inset-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-7 md:px-7 py-2.5 md:rounded-full bg-white dark:bg-[#050505] md:bg-gray-50/90 md:dark:bg-white/10 md:border border-gray-200 dark:border-white/15 md:shadow-xs overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-md:opacity-100 max-md:pointer-events-auto' : 'max-md:opacity-0 max-md:pointer-events-none'
                    }`}
                >
                    <XIcon
                        className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer text-gray-700 dark:text-gray-200'
                        onClick={() => setIsOpen(false)}
                    />
                    <NavLink onClick={() => { window.scrollTo(0, 0); setIsOpen(false) }} to='/' className={navLinkClass}>
                        Home
                    </NavLink>
                    <NavLink onClick={() => { window.scrollTo(0, 0); setIsOpen(false) }} to='/movie' className={navLinkClass}>
                        Movies
                    </NavLink>
                    <NavLink onClick={() => { window.scrollTo(0, 0); setIsOpen(false) }} to='/theatre' className={navLinkClass}>
                        Theaters
                    </NavLink>
                    <NavLink onClick={() => { window.scrollTo(0, 0); setIsOpen(false) }} to='/releases' className={navLinkClass}>
                        Releases
                    </NavLink>
                    <NavLink
                        onClick={() => { window.scrollTo(0, 0); setIsOpen(false) }}
                        to='/Favourite'
                        className={({ isActive }) =>
                            `flex items-center gap-1.5 transition-colors duration-200 ${
                                isActive
                                    ? 'text-primary font-semibold'
                                    : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white'
                            }`
                        }
                    >
                        Favorites
                        {favorites.length > 0 && (
                            <span className='px-1.5 py-0.5 text-[11px] bg-primary text-white rounded-full font-semibold leading-none'>
                                {favorites.length}
                            </span>
                        )}
                    </NavLink>
                    <NavLink onClick={() => { window.scrollTo(0, 0); setIsOpen(false) }} to='/admin' className={navLinkClass}>
                        Admin
                    </NavLink>
                </div>

                <div className='flex items-center gap-2.5 sm:gap-3.5'>
                    {/* Light / Dark Theme Toggle */}
                    <button
                        type='button'
                        onClick={toggleTheme}
                        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        className='flex items-center gap-1.5 px-3 py-2 rounded-full border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-white hover:border-primary/40 transition cursor-pointer text-xs font-semibold'
                    >
                        {isDark ? (
                            <>
                                <Sun className='w-4 h-4 text-amber-400' />
                                <span className='hidden sm:inline'>Light</span>
                            </>
                        ) : (
                            <>
                                <Moon className='w-4 h-4 text-gray-700' />
                                <span className='hidden sm:inline'>Dark</span>
                            </>
                        )}
                    </button>

                    <button
                        type='button'
                        onClick={() => setSearchOpen(true)}
                        aria-label='Search movies'
                        className='p-2 rounded-full text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition cursor-pointer'
                    >
                        <SearchIcon className='w-5 h-5' />
                    </button>

                    {!user ? (
                        <button
                            onClick={openSignIn}
                            className='px-5 py-2 bg-primary hover:bg-primary-dull text-white transition rounded-full font-medium text-sm cursor-pointer shadow-sm'
                        >
                            Login
                        </button>
                    ) : (
                        <UserButton>
                            <UserButton.MenuItems>
                                <UserButton.Action
                                    label="My Bookings"
                                    labelIcon={<TicketPlus width={16} />}
                                    onClick={() => navigate('/mybooking')}
                                />
                                <UserButton.Action
                                    label="Admin Dashboard"
                                    labelIcon={<LayoutDashboard width={16} />}
                                    onClick={() => navigate('/admin')}
                                />
                            </UserButton.MenuItems>
                        </UserButton>
                    )}

                    <MenuIcon
                        className='md:hidden w-7 h-7 cursor-pointer text-gray-800 dark:text-white'
                        onClick={() => setIsOpen(true)}
                    />
                </div>
            </div>

            {/* Search Modal */}
            {searchOpen && (
                <div
                    className='fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs pt-24 px-4'
                    onClick={() => setSearchOpen(false)}
                >
                    <div
                        className='w-full max-w-xl bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl overflow-hidden'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='flex items-center gap-3 px-4 py-3.5 border-b border-gray-200 dark:border-gray-800'>
                            <SearchIcon className='w-5 h-5 text-primary shrink-0' />
                            <input
                                type='text'
                                autoFocus
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder='Search movies by title or genre...'
                                className='w-full text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none bg-transparent'
                            />
                            <button
                                type='button'
                                onClick={() => setSearchOpen(false)}
                                className='p-1 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 cursor-pointer'
                            >
                                <XIcon className='w-5 h-5' />
                            </button>
                        </div>

                        <div className='max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800'>
                            {filteredMovies.length > 0 ? (
                                filteredMovies.map((movie) => (
                                    <button
                                        key={movie._id || movie.id}
                                        type='button'
                                        onClick={() => {
                                            setSearchOpen(false)
                                            setSearchQuery('')
                                            navigate(`/movie/${movie._id || movie.id}`)
                                            window.scrollTo(0, 0)
                                        }}
                                        className='w-full flex items-center gap-3.5 p-3.5 hover:bg-rose-50/60 dark:hover:bg-white/5 transition text-left cursor-pointer'
                                    >
                                        <img
                                            src={resolveImageUrl(movie.poster_path || movie.backdrop_path)}
                                            alt={movie.title}
                                            className='w-12 h-16 rounded-lg object-cover shrink-0 bg-gray-100 dark:bg-gray-800'
                                        />
                                        <div className='min-w-0 flex-1'>
                                            <p className='font-semibold text-sm text-gray-900 dark:text-white truncate'>
                                                {movie.title}
                                            </p>
                                            <p className='text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5'>
                                                {movie.genres?.map((g) => g.name).join(' • ')}
                                            </p>
                                        </div>
                                        <span className='text-xs font-semibold text-primary shrink-0'>
                                            Book →
                                        </span>
                                    </button>
                                ))
                            ) : (
                                <p className='p-6 text-center text-sm text-gray-500 dark:text-gray-400'>
                                    No movies matching "{searchQuery}"
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Navbar
