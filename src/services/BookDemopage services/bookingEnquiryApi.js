const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

// ===========================================================================
// BOOKING ENQUIRY — Service Methods
// ===========================================================================

/**
 * Get all booking enquiries (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with enquiries array
 */
export const getAllBookingEnquiries = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch booking enquiries");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single booking enquiry by ID
 * @param {string} id - Enquiry ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with enquiry data
 */
export const getBookingEnquiryById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch booking enquiry");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update booking enquiry status
 * @param {string} id - Enquiry ID
 * @param {string} status - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateBookingEnquiryStatus = async (id, status, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/${id}/status`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ status }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update booking enquiry status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a booking enquiry
 * @param {string} id - Enquiry ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteBookingEnquiry = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete booking enquiry");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
