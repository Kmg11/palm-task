# Booking

## Legacy Critique

1. **Mixed Overlap Logic**

    - **The Issue:** The legacy validator contains two separate approaches to checking interval overlaps (isAvailable and overlaps). They don't share code, and worse, they use conflicting boundary mathematics. isAvailable treats the time window as a closed interval (<= and >=), while overlaps treats it as an open/half-open interval (< and >).
    - **The Fix:** The new version eliminates duplicate logic entirely. It uses a single, mathematically sound expression (newBooking.start < existing.end && newBooking.end > existing.start) which treats bookings as half-open intervals ($[start, end)$). This ensures consistent evaluation across the board.

2. **Tight Coupling to a Hardcoded Global State (Static Object)**
   - **The Issue**: The legacy BookingValidator is an object that directly references a global static BookingRepository. This makes true unit testing impossible because you cannot isolate the validator's logic from the database state without risky, global mocking hacks. It also restricts you from injecting different repository behavior based on context.
   - **The Fix**: The new BookingValidator is a class that accepts its dependencies via its constructor (private val repository: BookingRepository). This follows the Dependency Inversion Principle. It allows us to seamlessly pass a lightweight InMemoryBookingRepository during testing and swap it out for a real database implementation in production without touching the validation code.