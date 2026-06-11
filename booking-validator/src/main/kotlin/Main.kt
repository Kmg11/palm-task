import java.time.Instant

fun main() {
    val bookingRepository = InMemoryBookingRepository()
    val bookingValidator = BookingValidator(bookingRepository)

    val newBooking1 = Booking(
        venueId = "venue-1",
        roomId = "room-1",
        start = Instant.parse("2026-06-10T10:00:00Z"),
        end = Instant.parse("2026-06-10T13:00:00Z"),
        customerEmail = "test3@test.com",
    )

    val newBooking2 = Booking(
        venueId = "venue-1",
        roomId = "room-1",
        start = Instant.parse("2026-06-10T13:00:00Z"),
        end = Instant.parse("2026-06-10T16:00:00Z"),
        customerEmail = "test3@test.com",
    )

    bookingRepository.save(newBooking1)

    val isValid = bookingValidator.validate(newBooking2)

    println("Booking valid: $isValid")
}
