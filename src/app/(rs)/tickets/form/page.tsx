import { getCustomer } from "@/lib/queries/getCustomer";
import { getTicket } from "@/lib/queries/getTicket";
import { BackButton } from "@/components/BackButton";
import * as Sentry from "@sentry/nextjs"
import TicketForm from "@/app/(rs)/tickets/form/TicketForm";

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>
}) {
    const { customerId, ticketId } = await searchParams

    if (!customerId && !ticketId) return {
        title: 'Missing Ticket ID or Customer ID'
    }

    if (customerId) return {
        title: `New Ticket for Customer #${customerId}`
    }

    if (ticketId) return {
        title: `Edit Ticket #${ticketId}`
    }
}

export default async function TicketFormPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>
}) {
    try {

        const { customerId, ticketId } = await searchParams

        if (!customerId && !ticketId) {
            return (
                <>
                    <h2 className="text-2xl mb-2">Ticket ID or Customer ID required to load ticket form</h2>
                    <BackButton title="Go Back" variant="default" />
                </>
            )
        }

        // Everyone has full access in portfolio demo mode
        const isManager = true

        // Default tech list for ticket assignment
        const defaultTechs = [
            { id: 'demo-tech@example.com', description: 'Demo Tech' },
            { id: 'senior-tech@example.com', description: 'Senior Tech' },
            { id: 'junior-tech@example.com', description: 'Junior Tech' },
        ]

        // New ticket form 
        if (customerId) {
            const customer = await getCustomer(parseInt(customerId))

            if (!customer) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            if (!customer.active) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} is not active.</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            // return ticket form with tech list
            return <TicketForm customer={customer} techs={defaultTechs} isManager={isManager} />
        }

        // Edit ticket form 
        if (ticketId) {
            const ticket = await getTicket(parseInt(ticketId))

            if (!ticket) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Ticket ID #{ticketId} not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            const customer = await getCustomer(ticket.customerId)

            // return ticket form with tech list
            return <TicketForm customer={customer} ticket={ticket} techs={defaultTechs} isManager={isManager} />
        }

    } catch (e) {
        if (e instanceof Error) {
            Sentry.captureException(e)
            throw e
        }
    }
}