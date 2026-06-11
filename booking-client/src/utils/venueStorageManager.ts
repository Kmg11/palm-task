const VENUE_LOCAL_STORAGE_KEY = "last_venue_id";

// last venue remembered: Using localStorage because this data is non-sensitive,
// needs to persist across browser restarts, and is specific to the device/user.
export const venueStorageManager = {
	getVenue: () => {
		return localStorage.getItem(VENUE_LOCAL_STORAGE_KEY) ?? "";
	},
	setVenue: (venueId: string) => {
		localStorage.setItem(VENUE_LOCAL_STORAGE_KEY, venueId);
	},
};
