export enum AvailabilityReasonEnum {
	FULLY_BOOKED = "fully_booked",
	VENUE_CLOSED = "venue_closed",
	OUTSIDE_HOURS = "outside_hours",
}

export type AvailabilityResponse = {
	available_slots: string[];
	reason: AvailabilityReasonEnum | null;
};

export const fetchAvailabilityService = async (venue: string, date: string) => {
	return new Promise<AvailabilityResponse>((resolve) => {
		setTimeout(() => {
			console.log("API called with venue: ", venue, "and date: ", date); // Debug log to verify the input

			// Logic to cycle through states for demo purposes
			const scenarios: AvailabilityResponse[] = [
				{ available_slots: [], reason: AvailabilityReasonEnum.FULLY_BOOKED },
				{ available_slots: [], reason: AvailabilityReasonEnum.VENUE_CLOSED },
				{ available_slots: [], reason: AvailabilityReasonEnum.OUTSIDE_HOURS },
				{ available_slots: ["09:00", "10:00", "11:00"], reason: null },
				{ available_slots: ["02:00", "03:00", "04:00", "05:00"], reason: null },
			];

			resolve(scenarios[Math.floor(Math.random() * scenarios.length)]);
		}, 2000);
	});
};
