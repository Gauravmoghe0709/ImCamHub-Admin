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
// WHAT TO EXPECT — Service Methods
// ===========================================================================

/**
 * Get What To Expect (Admin)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getWhatToExpect = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-to-expect`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    // Treat 400 and 404 as "not found" for singleton sections
    if (response.status === 400 || response.status === 404) {
      const error = new Error(data.message || "What to Expect section not found");
      error.status = response.status;
      throw error;
    }

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch what to expect section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create What To Expect
 * @param {FormData} payload - Contains image file, title, description
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createWhatToExpect = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-to-expect`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create what to expect section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update What To Expect
 * @param {string} id - What To Expect ID
 * @param {FormData} payload - Contains optional image file, title, description
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateWhatToExpect = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-to-expect/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update what to expect section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete What To Expect
 * @param {string} id - What To Expect ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteWhatToExpect = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo/what-to-expect/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete what to expect section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
