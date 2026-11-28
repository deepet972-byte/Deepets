import { getRecentBookings } from "@/lib/cms";
import { ClientWall } from "./ClientWall";

/**
 * Real recent bookings (entered in /admin → Recent Bookings, including phone
 * and WhatsApp bookings). Hidden when there are none from the last 30 days.
 */
export async function RecentBookingsStrip() {
    const bookings = await getRecentBookings();
    if (bookings.length === 0) return null;
    return <ClientWall bookings={bookings} />;
}
