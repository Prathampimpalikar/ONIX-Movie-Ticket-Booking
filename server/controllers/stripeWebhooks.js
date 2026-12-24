import Stripe from 'stripe'
import Booking from '../models/Booking.js'
import { inngest } from '../inngest/index.js'

export const stripeWebhooks = async (request, response) => {
    if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
        return response.status(503).send('Stripe webhook not configured')
    }

    const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY)
    const sig = request.headers['stripe-signature']

    let event
    try {
        event = stripeInstance.webhooks.constructEvent(
            request.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        )
    } catch (error) {
        return response.status(400).send(`Webhook Error: ${error.message}`)
    }

    try {
        switch (event.type) {
            case 'payment_intent.succeeded': {
                const paymentIntent = event.data.object
                const sessionList = await stripeInstance.checkout.sessions.list({
                    payment_intent: paymentIntent.id,
                })
                const session = sessionList.data[0]
                const bookingId = session?.metadata?.bookingId

                if (bookingId) {
                    await Booking.findByIdAndUpdate(bookingId, {
                        isPaid: true,
                        paymentLink: '',
                    })
                    inngest.send({
                        name: 'app/show.booked',
                        data: { bookingId },
                    }).catch((err) => console.warn('Inngest show.booked warning:', err.message))
                }
                break
            }
            case 'checkout.session.completed': {
                const session = event.data.object
                const bookingId = session?.metadata?.bookingId

                if (bookingId) {
                    await Booking.findByIdAndUpdate(bookingId, {
                        isPaid: true,
                        paymentLink: '',
                    })
                    inngest.send({
                        name: 'app/show.booked',
                        data: { bookingId },
                    }).catch((err) => console.warn('Inngest show.booked warning:', err.message))
                }
                break
            }
            default:
                console.log('Unhandled Stripe event type:', event.type)
        }
        response.json({ received: true })
    } catch (err) {
        console.error('Webhook processing error:', err)
        response.status(500).send('Internal Server Error')
    }
}
