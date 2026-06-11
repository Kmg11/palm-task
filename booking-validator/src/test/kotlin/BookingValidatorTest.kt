import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import java.time.Instant

class BookingValidatorTest {

    private lateinit var repository: BookingRepository
    private lateinit var validator: BookingValidator

    @BeforeEach
    fun setUp() {
        repository = InMemoryBookingRepository()
        validator = BookingValidator(repository)
    }

    @Test
    fun `should allow back-to-back bookings seamlessly`() {
        // Existing booking: 12:00 to 13:00
        val existing = createBooking("2026-06-10T12:00:00Z", "2026-06-10T13:00:00Z")
        repository.save(existing)

        // New booking: 13:00 to 14:00
        val newBooking = createBooking("2026-06-10T13:00:00Z", "2026-06-10T14:00:00Z")

        assertTrue(validator.validate(newBooking), "Back-to-back bookings should not conflict.")
    }

    @Test
    fun `should reject identical or strictly overlapping bookings`() {
        val existing = createBooking("2026-06-10T12:00:00Z", "2026-06-10T14:00:00Z")
        repository.save(existing)

        // Inside overlap
        assertFalse(validator.validate(createBooking("2026-06-10T12:30:00Z", "2026-06-10T13:30:00Z")))
        // Enclosing overlap
        assertFalse(validator.validate(createBooking("2026-06-10T11:00:00Z", "2026-06-10T15:00:00Z")))
        // Partial start overlap
        assertFalse(validator.validate(createBooking("2026-06-10T11:30:00Z", "2026-06-10T12:30:00Z")))
        // Partial end overlap
        assertFalse(validator.validate(createBooking("2026-06-10T13:30:00Z", "2026-06-10T14:30:00Z")))
    }

    @Test
    fun `should allow booking when room is completely empty`() {
        val newBooking = createBooking("2026-06-10T12:00:00Z", "2026-06-10T13:00:00Z")
        assertTrue(validator.validate(newBooking))
    }

    @Test
    fun `should throw exception if start time is not before end time`() {
        assertThrows(IllegalArgumentException::class.java) {
            validator.validate(createBooking("2026-06-10T14:00:00Z", "2026-06-10T13:00:00Z"))
        }
    }

    private fun createBooking(startIso: String, endIso: String): Booking {
        return Booking(
            venueId = "venue-1",
            roomId = "room-101",
            start = Instant.parse(startIso),
            end = Instant.parse(endIso),
            customerEmail = "test@hearthbookings.co.uk"
        )
    }
}