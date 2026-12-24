import { clerkClient } from '@clerk/express'
import Booking from '../models/Booking.js'
import Movie from '../models/Movie.js'

// Get logged-in user's bookings
export const getUserBookings = async (req, res) => {
    try {
        const { userId } = req.auth()
        if (!userId) {
            return res.status(401).json({ success: false, message: 'Authentication required' })
        }

        const bookings = await Booking.find({ user: userId })
            .populate({
                path: 'show',
                populate: { path: 'movie' },
            })
            .sort({ createdAt: -1 })

        res.json({ success: true, bookings })
    } catch (error) {
        console.error('getUserBookings error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}

// Toggle favorite movie in Clerk privateMetadata
export const updateFavorite = async (req, res) => {
    try {
        const { movieId } = req.body
        const { userId } = req.auth()

        if (!userId) {
            return res.status(401).json({ success: false, message: 'Authentication required' })
        }
        if (!movieId) {
            return res.status(400).json({ success: false, message: 'movieId is required' })
        }

        const user = await clerkClient.users.getUser(userId)
        const currentFavorites = Array.isArray(user.privateMetadata?.favorites)
            ? user.privateMetadata.favorites
            : []

        const targetId = String(movieId)
        const nextFavorites = currentFavorites.includes(targetId)
            ? currentFavorites.filter((item) => item !== targetId)
            : [...currentFavorites, targetId]

        await clerkClient.users.updateUserMetadata(userId, {
            privateMetadata: {
                ...user.privateMetadata,
                favorites: nextFavorites,
            },
        })

        res.json({ success: true, message: 'Favorite movies updated', favorites: nextFavorites })
    } catch (error) {
        console.error('updateFavorite error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}

// Get logged-in user's favorite movies
export const getFavorites = async (req, res) => {
    try {
        const { userId } = req.auth()
        if (!userId) {
            return res.status(401).json({ success: false, message: 'Authentication required' })
        }

        const user = await clerkClient.users.getUser(userId)
        const favorites = Array.isArray(user.privateMetadata?.favorites)
            ? user.privateMetadata.favorites
            : []

        const movies = await Movie.find({ _id: { $in: favorites } })
        res.json({ success: true, movies })
    } catch (error) {
        console.error('getFavorites error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}
