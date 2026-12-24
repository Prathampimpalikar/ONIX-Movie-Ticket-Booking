import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { useAuth, useUser } from '@clerk/clerk-react'
import { dummyShowsData, dummyDashboardData } from '../assets/assets'

const AppContext = createContext()

const TMDB_IMG_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p/original'
const API_BASE_URL = import.meta.env.VITE_BASE_URL || ''

export const resolveImageUrl = (path) => {
    if (!path) return ''
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:') || path.startsWith('/assets') || path.startsWith('./') || path.includes('assets/')) {
        return path
    }
    if (path.startsWith('/')) {
        return `${TMDB_IMG_BASE}${path}`
    }
    return path
}

export const AppProvider = ({ children }) => {
    const [shows, setShows] = useState(dummyShowsData)
    const [customShows, setCustomShows] = useState(() => {
        try {
            const saved = localStorage.getItem('onix_admin_shows')
            return saved ? JSON.parse(saved) : dummyDashboardData.activeShows
        } catch {
            return dummyDashboardData.activeShows
        }
    })
    const [isAdmin, setIsAdmin] = useState(false)
    const [loadingAdmin, setLoadingAdmin] = useState(false)

    const { user } = useUser()
    const { getToken } = useAuth()

    useEffect(() => {
        try {
            localStorage.setItem('onix_admin_shows', JSON.stringify(customShows))
        } catch (err) {
            console.error('Failed to persist admin shows:', err)
        }
    }, [customShows])

    const fetchIsAdmin = useCallback(async () => {
        if (!API_BASE_URL || !user) {
            setIsAdmin(true) // Allow local/demo admin preview when backend isn't wired
            return
        }
        setLoadingAdmin(true)
        try {
            const token = await getToken()
            const res = await fetch(`${API_BASE_URL}/api/admin/is-admin`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            const data = await res.json()
            setIsAdmin(Boolean(data.isAdmin))
        } catch {
            setIsAdmin(true)
        } finally {
            setLoadingAdmin(false)
        }
    }, [user, getToken])

    const fetchShows = useCallback(async () => {
        if (!API_BASE_URL) {
            setShows(dummyShowsData)
            return
        }
        try {
            const res = await fetch(`${API_BASE_URL}/api/show/all`)
            const data = await res.json()
            if (data.success && Array.isArray(data.shows) && data.shows.length > 0) {
                setShows(data.shows)
            } else {
                setShows(dummyShowsData)
            }
        } catch {
            setShows(dummyShowsData)
        }
    }, [])

    useEffect(() => {
        fetchShows()
    }, [fetchShows])

    useEffect(() => {
        fetchIsAdmin()
    }, [fetchIsAdmin])

    const addLocalShows = (movie, dateTimeEntries, showPrice) => {
        const created = []
        dateTimeEntries.forEach(({ date, times }) => {
            times.forEach((time) => {
                created.push({
                    _id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                    movie,
                    showDateTime: new Date(`${date}T${time}`).toISOString(),
                    showPrice: Number(showPrice),
                    occupiedSeats: {},
                })
            })
        })
        if (created.length > 0) {
            setCustomShows((prev) => [...created, ...prev])
            setShows((prev) => {
                const exists = prev.some((m) => String(m._id || m.id) === String(movie._id || movie.id))
                return exists ? prev : [movie, ...prev]
            })
        }
        return created
    }

    const deleteLocalShow = (showId) => {
        setCustomShows((prev) => prev.filter((s) => s._id !== showId))
    }

    const value = {
        apiBaseUrl: API_BASE_URL,
        imageBaseUrl: TMDB_IMG_BASE,
        resolveImageUrl,
        shows,
        setShows,
        customShows,
        addLocalShows,
        deleteLocalShow,
        fetchShows,
        isAdmin,
        loadingAdmin,
        user,
        getToken,
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider')
    }
    return context
}
