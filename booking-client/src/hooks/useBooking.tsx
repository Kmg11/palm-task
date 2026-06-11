import { useState } from "react";
import {
	fetchAvailabilityService,
	type AvailabilityResponse,
} from "../services";
import { venueStorageManager } from "../utils";

export const useBooking = () => {
	const [loading, setLoading] = useState(false);
	const [data, setData] = useState<AvailabilityResponse>({
		available_slots: [],
		reason: null,
	});
	const [selectedDate, setSelectedDate] = useState("");
	const [selectedVenue, setSelectedVenue] = useState(
		venueStorageManager.getVenue(),
	);

	const handleDateChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
		setSelectedDate(e.target.value);
	};

	const handleVenueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const venue = e.target.value;

		setSelectedVenue(venue);
		venueStorageManager.setVenue(venue);
	};

	const handleSearch = async () => {
		if (!selectedDate || !selectedVenue) return;

		setLoading(true);

		const result = await fetchAvailabilityService(selectedVenue, selectedDate);

		setData(result);
		setLoading(false);
	};

	return {
		loading,
		data,
		selectedDate,
		selectedVenue,
		handleDateChange,
		handleVenueChange,
		handleSearch,
	};
};
