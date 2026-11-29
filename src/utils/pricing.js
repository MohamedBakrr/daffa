/**
 * Shared pricing and time-duration helpers for DAFFA experiences & booking.
 * Rules:
 * - perHour: hourlyPricePerPerson * hours * guests
 * - perPerson: pricePerPerson * guests
 * - perDay: dailyPrice * days (only when multi-day is supported)
 * - Add-ons (services): calculated independently by unit ('perPerson' | 'perHour' | 'perTrip' | 'perDay')
 */

export const SERVICE_FEE_RATE = 0.03;

/**
 * Parse "HH:MM" or "HH:MM AM/PM" into minutes since midnight.
 */
export const parseTimeToMinutes = (timeStr) => {
    if (!timeStr || typeof timeStr !== 'string') return null;
    const trimmed = timeStr.trim();

    const ampmMatch = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (ampmMatch) {
        let hours = parseInt(ampmMatch[1], 10);
        const minutes = parseInt(ampmMatch[2], 10);
        const period = ampmMatch[3].toUpperCase();
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        return hours * 60 + minutes;
    }

    const h24Match = trimmed.match(/^(\d{1,2}):(\d{2})$/);
    if (h24Match) {
        const hours = parseInt(h24Match[1], 10);
        const minutes = parseInt(h24Match[2], 10);
        if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
            return hours * 60 + minutes;
        }
    }

    return null;
};

/**
 * Compute duration in hours between startTime and endTime.
 * Returns 0 if invalid or if endTime <= startTime.
 */
export const calculateHours = (startTime, endTime) => {
    const startMin = parseTimeToMinutes(startTime);
    const endMin = parseTimeToMinutes(endTime);
    if (startMin === null || endMin === null || endMin <= startMin) return 0;
    const diffHours = (endMin - startMin) / 60;
    return Math.round(diffHours * 100) / 100;
};

/**
 * Compute base booking price before add-ons and service fee.
 */
export const calculateBasePrice = ({
    price = 0,
    priceUnit = 'perPerson',
    guests = 1,
    hours = 1,
    days = 1,
}) => {
    const numericPrice = Number(price) || 0;
    const numericGuests = Math.max(1, Number(guests) || 1);

    if (priceUnit === 'perHour') {
        const validHours = Math.max(0, Number(hours) || 0);
        return numericPrice * validHours * numericGuests;
    }

    if (priceUnit === 'perDay') {
        const validDays = Math.max(1, Number(days) || 1);
        return numericPrice * validDays;
    }

    // perPerson
    return numericPrice * numericGuests;
};

/**
 * Compute an individual add-on service price based on its independent unit.
 */
export const calculateServicePrice = (
    service,
    { guests = 1, hours = 1, days = 1 } = {}
) => {
    if (!service) return 0;
    const unitPrice = Number(service.price) || 0;
    const unit = service.unit || (service.perPerson ? 'perPerson' : 'perTrip');
    const numericGuests = Math.max(1, Number(guests) || 1);
    const numericHours = Math.max(1, Number(hours) || 1);
    const numericDays = Math.max(1, Number(days) || 1);

    switch (unit) {
        case 'perPerson':
            return unitPrice * numericGuests;
        case 'perHour':
            return unitPrice * numericHours;
        case 'perDay':
            return unitPrice * numericDays;
        case 'perTrip':
        default:
            return unitPrice;
    }
};

/**
 * Human-readable full unit label for an experience price.
 */
export const getPriceUnitLabel = (priceUnit, lang = 'en') => {
    const isAr = lang === 'ar';
    switch (priceUnit) {
        case 'perHour':
            return isAr ? 'ج.م / فرد / ساعة' : 'EGP / person / hr';
        case 'perPerson':
            return isAr ? 'ج.م / فرد / رحلة' : 'EGP / person / trip';
        case 'perDay':
            return isAr ? 'ج.م / يوم' : 'EGP / day';
        default:
            return isAr ? 'ج.م / فرد / رحلة' : 'EGP / person / trip';
    }
};

/**
 * Short unit suffix (after currency) for compact cards & breakdowns.
 */
export const getShortUnitLabel = (priceUnit, lang = 'en') => {
    const isAr = lang === 'ar';
    switch (priceUnit) {
        case 'perHour':
            return isAr ? 'فرد / ساعة' : 'person / hr';
        case 'perPerson':
            return isAr ? 'فرد / رحلة' : 'person / trip';
        case 'perDay':
            return isAr ? 'يوم' : 'day';
        default:
            return isAr ? 'فرد / رحلة' : 'person / trip';
    }
};

/**
 * Human-readable unit label for an add-on service.
 */
export const getServiceUnitLabel = (service, lang = 'en') => {
    const isAr = lang === 'ar';
    const unit = service?.unit || (service?.perPerson ? 'perPerson' : 'perTrip');
    switch (unit) {
        case 'perPerson':
            return isAr ? 'للفرد' : 'per person';
        case 'perHour':
            return isAr ? 'للساعة' : 'per hour';
        case 'perDay':
            return isAr ? 'لليوم' : 'per day';
        case 'perTrip':
        default:
            return isAr ? 'للمرة' : 'per trip';
    }
};
