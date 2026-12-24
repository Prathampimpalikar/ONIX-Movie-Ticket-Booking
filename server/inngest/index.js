import { Inngest } from 'inngest'
import User from '../models/User.js'
import Booking from '../models/Booking.js'
import Show from '../models/Show.js'
import sendEmail from '../configs/nodeMailer.js'

export const inngest = new Inngest({ id: 'oinx-movie-booking' })

// Sync Clerk user creation to MongoDB
const syncUserCreation = inngest.createFunction(
    { id: 'sync-user-from-clerk' },
    { event: 'clerk/user.created' },
    async ({ event }) => {
        const { id, first_name, last_name, email_addresses, image_url } = event.data
        const userData = {
            _id: id,
            email: email_addresses?.[0]?.email_address || '',
            name: `${first_name || ''} ${last_name || ''}`.trim() || 'ONIX User',
            image: image_url || '',
        }
        await User.findByIdAndUpdate(id, userData, { upsert: true, new: true })
    }
)

// Sync Clerk user deletion from MongoDB
const syncUserDeletion = inngest.createFunction(
    { id: 'delete-user-with-clerk' },
    { event: 'clerk/user.deleted' },
    async ({ event }) => {
        const { id } = event.data
        await User.findByIdAndDelete(id)
    }
)

// Sync Clerk user updates to MongoDB
const syncUserUpdation = inngest.createFunction(
    { id: 'update-user-from-clerk' },
    { event: 'clerk/user.updated' },
    async ({ event }) => {
        const { id, first_name, last_name, email_addresses, image_url } = event.data
        const userData = {
            _id: id,
            email: email_addresses?.[0]?.email_address || '',
            name: `${first_name || ''} ${last_name || ''}`.trim() || 'ONIX User',
            image: image_url || '',
        }
        await User.findByIdAndUpdate(id, userData, { upsert: true, new: true })
    }
)

// Release held seats and delete unpaid booking after 10 minutes
const releaseSeatsAndDeleteBooking = inngest.createFunction(
    { id: 'release-seats-delete-booking' },
    { event: 'app/checkpayment' },
    async ({ event, step }) => {
        const tenMinutesLater = new Date(Date.now() + 10 * 60 * 1000)
        await step.sleepUntil('wait-for-10-minutes', tenMinutesLater)

        await step.run('check-payment-status', async () => {
            const bookingId = event.data.bookingId
            const booking = await Booking.findById(bookingId)

            if (booking && !booking.isPaid) {
                const show = await Show.findById(booking.show)
                if (show) {
                    booking.bookedSeats.forEach((seat) => {
                        delete show.occupiedSeats[seat]
                    })
                    show.markModified('occupiedSeats')
                    await show.save()
                }
                await Booking.findByIdAndDelete(booking._id)
            }
        })
    }
)

// Send booking confirmation email after payment succeeds
const sendBookingConfirmationEmail = inngest.createFunction(
    { id: 'send-booking-confirmation-email' },
    { event: 'app/show.booked' },
    async ({ event }) => {
        const { bookingId } = event.data

        const booking = await Booking.findById(bookingId)
            .populate({
                path: 'show',
                populate: { path: 'movie', model: 'Movie' },
            })
            .populate('user')

        if (!booking || !booking.user?.email || !booking.show?.movie) return

        const showDate = new Date(booking.show.showDateTime).toLocaleDateString('en-US', {
            timeZone: 'Asia/Kolkata',
        })
        const showTime = new Date(booking.show.showDateTime).toLocaleTimeString('en-US', {
            timeZone: 'Asia/Kolkata',
        })

        await sendEmail({
            to: booking.user.email,
            subject: `Payment Confirmation: "${booking.show.movie.title}" booked!`,
            body: `
                <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
                    <h2>Hi ${booking.user.name},</h2>
                    <p>Your booking for <strong style="color: #E20137;">"${booking.show.movie.title}"</strong> is confirmed.</p>
                    <p>
                        <strong>Date:</strong> ${showDate}<br/>
                        <strong>Time:</strong> ${showTime}<br/>
                        <strong>Seats:</strong> ${booking.bookedSeats.join(', ')}<br/>
                        <strong>Total Paid:</strong> ₹${booking.amount}
                    </p>
                    <p>Enjoy the show!<br/>— ONIX Team</p>
                </div>
            `,
        })
    }
)

// Send automated show reminders every 8 hours
const sendShowReminders = inngest.createFunction(
    { id: 'send-show-reminders' },
    { cron: '0 */8 * * *' },
    async ({ step }) => {
        const now = new Date()
        const in8Hours = new Date(now.getTime() + 8 * 60 * 60 * 1000)
        const windowStart = new Date(in8Hours.getTime() - 10 * 60 * 1000)

        const reminderTasks = await step.run('prepare-reminder-tasks', async () => {
            const shows = await Show.find({
                showDateTime: { $gte: windowStart, $lte: in8Hours },
            }).populate('movie')

            const tasks = []
            for (const show of shows) {
                if (!show.movie || !show.occupiedSeats) continue
                const userIds = [...new Set(Object.values(show.occupiedSeats))]
                if (userIds.length === 0) continue

                const users = await User.find({ _id: { $in: userIds } }).select('name email')
                for (const user of users) {
                    tasks.push({
                        userEmail: user.email,
                        userName: user.name,
                        movieTitle: show.movie.title,
                        showTime: show.showDateTime,
                    })
                }
            }
            return tasks
        })

        if (reminderTasks.length === 0) {
            return { sent: 0, message: 'No reminders to send.' }
        }

        const results = await step.run('send-all-reminders', async () => {
            return Promise.allSettled(
                reminderTasks.map((task) =>
                    sendEmail({
                        to: task.userEmail,
                        subject: `Reminder: Your movie "${task.movieTitle}" starts soon!`,
                        body: `
                            <div style="font-family: Arial, sans-serif; padding: 20px;">
                                <h2>Hello ${task.userName},</h2>
                                <p>Quick reminder that your movie <strong style="color: #E20137;">"${task.movieTitle}"</strong> starts at ${new Date(task.showTime).toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata' })}.</p>
                                <p>Enjoy the show!<br/>ONIX Team</p>
                            </div>
                        `,
                    })
                )
            )
        })

        const sent = results.filter((r) => r.status === 'fulfilled').length
        return { sent, failed: results.length - sent }
    }
)

// Send email notifications when a new movie show is added
const sendNewShowNotifications = inngest.createFunction(
    { id: 'send-new-show-notifications' },
    { event: 'app/show.added' },
    async ({ event }) => {
        const { movieTitle } = event.data
        const users = await User.find({})

        await Promise.allSettled(
            users
                .filter((u) => u.email)
                .map((user) =>
                    sendEmail({
                        to: user.email,
                        subject: `New Show Added: ${movieTitle}`,
                        body: `
                            <div style="font-family: Arial, sans-serif; padding: 20px;">
                                <h2>Hi ${user.name},</h2>
                                <p>We've just added new showtimes for <strong style="color: #E20137;">"${movieTitle}"</strong> on ONIX.</p>
                                <p>Visit our website to book your favorite seats!</p>
                                <br/>
                                <p>Best regards,<br/>ONIX Team</p>
                            </div>
                        `,
                    })
                )
        )

        return { message: 'Notifications processed.' }
    }
)

export const functions = [
    syncUserCreation,
    syncUserDeletion,
    syncUserUpdation,
    releaseSeatsAndDeleteBooking,
    sendBookingConfirmationEmail,
    sendShowReminders,
    sendNewShowNotifications,
]
