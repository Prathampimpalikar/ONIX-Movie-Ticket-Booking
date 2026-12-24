import React from "react"
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import BrandLogo from './BrandLogo'

const Footer = () => {
    return (
        <footer className="mt-20 px-6 md:px-16 lg:px-36 w-full bg-gray-50 dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 pt-14 transition-colors duration-300">
            <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-200 dark:border-gray-800 pb-10">
                <div className="md:max-w-96">
                    <BrandLogo size="lg" />
                    <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                        Discover, book, and enjoy your favorite movies with ONIX. Experience hassle-free movie ticket bookings with real-time seat selections and instant e-tickets.
                    </p>
                    <div className="flex items-center gap-3 mt-5">
                        <img src={assets.googlePlay} alt="google play" className="h-10 w-auto rounded-lg shadow-xs border border-gray-200 dark:border-white/20" />
                        <img src={assets.appStore} alt="app store" className="h-10 w-auto rounded-lg shadow-xs border border-gray-200 dark:border-white/20" />
                    </div>
                </div>
                <div className="flex-1 flex items-start md:justify-end gap-16 md:gap-32">
                    <div>
                        <h2 className="font-semibold mb-4 text-gray-900 dark:text-white">Company</h2>
                        <ul className="text-sm space-y-2.5">
                            <li><Link to="/" onClick={() => window.scrollTo(0, 0)} className="hover:text-primary dark:hover:text-white transition">Home</Link></li>
                            <li><Link to="/movie" onClick={() => window.scrollTo(0, 0)} className="hover:text-primary dark:hover:text-white transition">Movies</Link></li>
                            <li><Link to="/theatre" onClick={() => window.scrollTo(0, 0)} className="hover:text-primary dark:hover:text-white transition">Theaters</Link></li>
                            <li><Link to="/releases" onClick={() => window.scrollTo(0, 0)} className="hover:text-primary dark:hover:text-white transition">Releases</Link></li>
                            <li><Link to="/admin" onClick={() => window.scrollTo(0, 0)} className="hover:text-primary dark:hover:text-white transition">Admin Panel</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-semibold mb-4 text-gray-900 dark:text-white">Get in touch</h2>
                        <div className="text-sm space-y-2.5 text-gray-600 dark:text-gray-400">
                            <p>+1-234-567-890</p>
                            <p>support@onix.com</p>
                        </div>
                    </div>
                </div>
            </div>
            <p className="py-5 text-center text-sm text-gray-500 dark:text-gray-400">
                Copyright {new Date().getFullYear()} © ONIX. All Rights Reserved.
            </p>
        </footer>
    )
}

export default Footer
