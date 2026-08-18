const API_URL = 'http://127.0.0.1:8000/api';

export const fetchCruises = async () => {
    const response = await fetch(`${API_URL}/cruises/`);
    if (!response.ok) {
        throw new Error('Failed to fetch cruises');
    }
    return response.json();
};

export const fetchPriceBreakdown = async (bookingData) => {
    const response = await fetch(`${API_URL}/bookings/price`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
    });
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to fetch pricing');
    }
    return response.json();
};

export const createBooking = async (bookingData) => {
    const response = await fetch(`${API_URL}/bookings/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to create booking');
    }
    return response.json();
};
