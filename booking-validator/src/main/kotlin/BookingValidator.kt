import java.time.Instant

data class Booking(
    val venueId: String,
    val roomId: String,
    val start: Instant,
    val end: Instant,
    val customerEmail: String
)

interface BookingRepository {
    fun findByRoom(roomId: String): List<Booking>
    fun save(booking: Booking)
}

class InMemoryBookingRepository: BookingRepository {
    private val store = mutableListOf<Booking>()

    override fun findByRoom(roomId: String): List<Booking> {
        return store.filter { it.roomId == roomId }
    }

    override fun save(booking: Booking) {
        store.add(booking)
    }
}

class BookingValidator(private val repository: BookingRepository) {
    private fun overlaps(a: Booking, b: Booking): Boolean {
        return a.start < b.end && a.end > b.start
    }

    fun validate(newBooking: Booking): Boolean {
        require(newBooking.start.isBefore(newBooking.end)) { "Booking start time must be before end time." }

        val existingBookings = repository.findByRoom(newBooking.roomId)

        for (b in existingBookings) {
            if (overlaps(newBooking, b)) {
                return false
            }
        }

        return true
    }
}
