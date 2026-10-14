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
// TESTIMONIAL — Service Methods
// ===========================================================================

/**
 * Get Testimonial (Admin)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getTestimonial = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/testimonial`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    // Treat 400 and 404 as "not found" for singleton sections
    if (response.status === 400 || response.status === 404) {
      const error = new Error(data.message || "Testimonial not found");
      error.status = response.status;
      throw error;
    }

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch testimonial");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Testimonial
 * @param {Object} payload - Contains quote, authorName, authorRole, authorCompany
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createTestimonial = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/testimonial`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create testimonial");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Testimonial
 * @param {string} id - Testimonial ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateTestimonial = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/testimonial/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update testimonial");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Testimonial
 * @param {string} id - Testimonial ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteTestimonial = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/testimonial/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete testimonial");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
