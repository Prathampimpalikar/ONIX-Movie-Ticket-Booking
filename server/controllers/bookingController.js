import Stripe from 'stripe'
import Booking from '../models/Booking.js'
import Show from '../models/Show.js'
import { inngest } from '../inngest/index.js'

const checkSeatsAvailability = async (showId, selectedSeats) => {
    try {
        const showData = await Show.findById(showId)
        if (!showData) return false

        const occupiedSeats = showData.occupiedSeats || {}
        const isAnySeatTaken = selectedSeats.some((seat) => occupiedSeats[seat])
        return !isAnySeatTaken
    } catch (error) {
        console.error('checkSeatsAvailability error:', error.message)
        return false
    }
}

export const createBooking = async (req, res) => {
    try {
        const { userId } = req.auth()
        const { showId, selectedSeats } = req.body
        const { origin } = req.headers

        if (!userId) {
            return res.status(401).json({ success: false, message: 'Please sign in to book tickets' })
        }

        if (!showId || !Array.isArray(selectedSeats) || selectedSeats.length === 0) {
            return res.status(400).json({ success: false, message: 'Show and selected seats are required' })
        }

        const isAvailable = await checkSeatsAvailability(showId, selectedSeats)
        if (!isAvailable) {
            return res.status(409).json({
                success: false,
                message: 'Selected seats are not available.',
            })
        }

        const showData = await Show.findById(showId).populate('movie')
        if (!showData) {
            return res.status(404).json({ success: false, message: 'Show not found' })
        }

        const booking = await Booking.create({
            user: userId,
            show: showId,
            amount: showData.showPrice * selectedSeats.length,
            bookedSeats: selectedSeats,
        })

        selectedSeats.forEach((seat) => {
            showData.occupiedSeats[seat] = userId
        })
        showData.markModified('occupiedSeats')
        await showData.save()

        if (!process.env.STRIPE_SECRET_KEY) {
            return res.json({
                success: true,
                booking,
                message: 'Booking created (Stripe key not configured; payment marked pending)',
            })
        }

        const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY)
        const currency = (process.env.CURRENCY || 'inr').toLowerCase()

        const session = await stripeInstance.checkout.sessions.create({
            success_url: `${origin}/loading/mybooking`,
            cancel_url: `${origin}/mybooking`,
            line_items: [
                {
                    price_data: {
                        currency,
                        product_data: {
                            name: showData.movie.title,
                        },
                        unit_amount: Math.floor(booking.amount * 100),
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            metadata: {
                bookingId: booking._id.toString(),
            },
            expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
        })

        booking.paymentLink = session.url
        await booking.save()

        inngest.send({
            name: 'app/checkpayment',
            data: { bookingId: booking._id.toString() },
        }).catch((err) => console.warn('Inngest checkpayment warning:', err.message))

        res.json({ success: true, url: session.url })
    } catch (error) {
        console.error('createBooking error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getOccupiedSeats = async (req, res) => {
    try {
        const { showId } = req.params
        const showData = await Show.findById(showId)
        if (!showData) {
            return res.status(404).json({ success: false, message: 'Show not found' })
        }

        const occupiedSeats = Object.keys(showData.occupiedSeats || {})
        res.json({ success: true, occupiedSeats })
    } catch (error) {
        console.error('getOccupiedSeats error:', error.message)
        res.status(500).json({ success: false, message: error.message })
    }
}
