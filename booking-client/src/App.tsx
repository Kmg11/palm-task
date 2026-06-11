import { AvailabilityReasonEnum } from "./services";
import { useBooking } from "./hooks";
import { Input, Loading, NoteCard } from "./components";
import "./App.css";

const emptyStates: Record<
	AvailabilityReasonEnum,
	{ title: string; text: string }
> = {
	[AvailabilityReasonEnum.FULLY_BOOKED]: {
		title: "Fully Booked",
		text: "Sorry! All slots for this day are taken. Please try another date.",
	},
	[AvailabilityReasonEnum.VENUE_CLOSED]: {
		title: "Venue Closed",
		text: "The venue is not operating on this date (e.g., Public Holiday).",
	},
	[AvailabilityReasonEnum.OUTSIDE_HOURS]: {
		title: "Outside Operating Hours",
		text: "This time falls outside our normal schedule.",
	},
};

const App = () => {
	const {
		data,
		loading,
		selectedDate,
		selectedVenue,
		handleDateChange,
		handleVenueChange,
		handleSearch,
	} = useBooking();

	return (
		<div className="app-container">
			<div className="booking-container">
				<h1>Book your visit</h1>

				<Input
					label="Select Venue: "
					labelFor="venue"
					inputProps={{
						value: selectedVenue,
						onChange: handleVenueChange,
						placeholder: "Enter Venue Name",
						disabled: loading,
						style: { width: "100%" },
					}}
				/>

				<Input
					label="Select Date: "
					labelFor="date"
					inputProps={{
						type: "date",
						name: "date",
						value: selectedDate,
						onChange: handleDateChange,
						disabled: loading,
						style: { width: "100%" },
					}}
				/>

				<button
					className="search-button"
					onClick={handleSearch}
					disabled={loading || !selectedDate || !selectedVenue}
				>
					Search
				</button>

				{loading ? (
					<Loading loadingText="Checking availability..." />
				) : (
					<>
						{data.available_slots.length > 0 ? (
							<div className="time-slots">
								{data.available_slots.map((slot) => (
									<button key={slot} className="time-slot">
										{slot}
									</button>
								))}
							</div>
						) : (
							<>
								{data.reason && (
									<NoteCard
										title={emptyStates[data.reason].title}
										text={emptyStates[data.reason].text}
									/>
								)}
							</>
						)}
					</>
				)}
			</div>
		</div>
	);
};

export default App;
