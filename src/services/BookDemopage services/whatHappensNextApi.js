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
// WHAT HAPPENS NEXT — Service Methods
// ===========================================================================

/**
 * Get What Happens Next (Admin)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getWhatHappensNext = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-happens-next`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    // Treat 400 and 404 as "not found" for singleton sections
    if (response.status === 400 || response.status === 404) {
      const error = new Error(data.message || "What Happens Next section not found");
      error.status = response.status;
      throw error;
    }

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch what happens next section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create What Happens Next
 * @param {Object} payload - Contains sectionTitle and steps array
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createWhatHappensNext = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-happens-next`, {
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
      throw new Error(data.message || "Failed to create what happens next section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update What Happens Next
 * @param {string} id - What Happens Next ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateWhatHappensNext = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-happens-next/${id}`, {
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
      throw new Error(data.message || "Failed to update what happens next section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete What Happens Next
 * @param {string} id - What Happens Next ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteWhatHappensNext = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-happens-next/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete what happens next section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
