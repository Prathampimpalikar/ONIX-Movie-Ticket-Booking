import axios from 'axios'
import Movie from '../models/Movie.js'
import Show from '../models/Show.js'
import { inngest } from '../inngest/index.js'

// Fetch now-playing movies from TMDB
export const getNowPlayingMovies = async (req, res) => {
    try {
        if (!process.env.TMDB_API_KEY) {
            return res.status(503).json({
                success: false,
                message: 'TMDB_API_KEY is not configured on the server',
            })
        }

        const { data } = await axios.get('https://api.themoviedb.org/3/movie/now_playing', {
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
        })

        res.json({ success: true, movies: data.results })
    } catch (error) {
        console.error('getNowPlayingMovies error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}

// Add new show(s) to the database (Admin)
export const addShow = async (req, res) => {
    try {
        const { movieId, showsInput, showPrice, movieData } = req.body

        if (!movieId || !Array.isArray(showsInput) || showsInput.length === 0 || !showPrice) {
            return res.status(400).json({
                success: false,
                message: 'movieId, showsInput, and showPrice are required',
            })
        }

        let movie = await Movie.findById(movieId)

        if (!movie) {
            if (movieData && movieData.title) {
                movie = await Movie.create({
                    _id: String(movieId),
                    title: movieData.title,
                    overview: movieData.overview || '',
                    poster_path: movieData.poster_path || '',
                    backdrop_path: movieData.backdrop_path || movieData.poster_path || '',
                    genres: movieData.genres || [],
                    casts: movieData.casts || [],
                    release_date: movieData.release_date || new Date().toISOString().split('T')[0],
                    original_language: movieData.original_language || 'en',
                    tagline: movieData.tagline || '',
                    vote_average: Number(movieData.vote_average || 7.5),
                    runtime: Number(movieData.runtime || 120),
                })
            } else {
                if (!process.env.TMDB_API_KEY) {
                    return res.status(400).json({
                        success: false,
                        message: 'TMDB_API_KEY not configured and movieData not provided',
                    })
                }

                const [movieDetailsResponse, movieCreditsResponse] = await Promise.all([
                    axios.get(`https://api.themoviedb.org/3/movie/${movieId}`, {
                        headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
                    }),
                    axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits`, {
                        headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
                    }),
                ])

                const movieApiData = movieDetailsResponse.data
                const movieCreditsData = movieCreditsResponse.data

                movie = await Movie.create({
                    _id: String(movieId),
                    title: movieApiData.title,
                    overview: movieApiData.overview,
                    poster_path: movieApiData.poster_path,
                    backdrop_path: movieApiData.backdrop_path,
                    genres: movieApiData.genres,
                    casts: movieCreditsData.cast,
                    release_date: movieApiData.release_date,
                    original_language: movieApiData.original_language,
                    tagline: movieApiData.tagline || '',
                    vote_average: movieApiData.vote_average,
                    runtime: movieApiData.runtime,
                })
            }
        }

        const showsToCreate = []
        showsInput.forEach((show) => {
            const showDate = show.date
            ;(show.time || []).forEach((time) => {
                const dateTimeString = `${showDate}T${time}`
                showsToCreate.push({
                    movie: String(movieId),
                    showDateTime: new Date(dateTimeString),
                    showPrice: Number(showPrice),
                    occupiedSeats: {},
                })
            })
        })

        if (showsToCreate.length > 0) {
            await Show.insertMany(showsToCreate)
        }

        // Trigger Inngest notification event if configured
        inngest.send({
            name: 'app/show.added',
            data: { movieTitle: movie.title },
        }).catch((err) => console.warn('Inngest send warning:', err.message))

        res.json({ success: true, message: 'Show Added successfully.' })
    } catch (error) {
        console.error('addShow error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}

// Get all upcoming unique shows
export const getShows = async (req, res) => {
    try {
        const shows = await Show.find({ showDateTime: { $gte: new Date() } })
            .populate('movie')
            .sort({ showDateTime: 1 })

        const uniqueMoviesMap = new Map()
        shows.forEach((show) => {
            if (show.movie && !uniqueMoviesMap.has(String(show.movie._id))) {
                uniqueMoviesMap.set(String(show.movie._id), show.movie)
            }
        })

        res.json({ success: true, shows: Array.from(uniqueMoviesMap.values()) })
    } catch (error) {
        console.error('getShows error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}

// Get a single movie and its upcoming showtimes grouped by date
export const getShow = async (req, res) => {
    try {
        const { movieId } = req.params
        const shows = await Show.find({
            movie: movieId,
            showDateTime: { $gte: new Date() },
        })

        const movie = await Movie.findById(movieId)
        if (!movie) {
            return res.status(404).json({ success: false, message: 'Movie not found' })
        }

        const dateTime = {}
        shows.forEach((show) => {
            const date = show.showDateTime.toISOString().split('T')[0]
            if (!dateTime[date]) {
                dateTime[date] = []
            }
            dateTime[date].push({ time: show.showDateTime, showId: show._id })
        })

        res.json({ success: true, movie, dateTime })
    } catch (error) {
        console.error('getShow error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}
