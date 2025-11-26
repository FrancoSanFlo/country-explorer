/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - Latitude of first point
 * @param {number} lon1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lon2 - Longitude of second point
 * @returns {number} Distance in kilometers
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radio de la Tierra en km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
}

/**
 * Convert kilometers to miles
 * @param {number} km - Distance in kilometers
 * @returns {number} Distance in miles
 */
export function kmToMiles(km) {
  return km * 0.621371;
}

/**
 * Estimate flight time based on distance
 * @param {number} distance - Distance in kilometers
 * @param {number} averageSpeed - Average flight speed in km/h (default: 900)
 * @returns {number} Flight time in hours
 */
export function estimateFlightTime(distance, averageSpeed = 900) {
  return distance / averageSpeed;
}

/**
 * Format duration from hours to hours and minutes
 * @param {number} hours - Duration in hours
 * @returns {object} Object with hours and minutes
 */
export function formatDuration(hours) {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  
  return { hours: h, minutes: m };
}

/**
 * Calculate time zone difference
 * @param {string} tz1 - First timezone (e.g., "UTC+02:00")
 * @param {string} tz2 - Second timezone
 * @returns {number} Difference in hours
 */
export function calculateTimezoneDifference(tz1, tz2) {
  // Extract offset from UTC format
  const extractOffset = (tz) => {
    const match = tz.match(/UTC([+-]\d{2}):(\d{2})/);
    if (!match) return 0;
    const hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    return hours + (hours >= 0 ? minutes / 60 : -minutes / 60);
  };

  const offset1 = extractOffset(tz1);
  const offset2 = extractOffset(tz2);
  
  return Math.abs(offset2 - offset1);
}

