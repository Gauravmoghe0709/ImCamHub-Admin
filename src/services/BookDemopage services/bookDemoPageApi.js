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
// BOOK DEMO PAGE — Service Methods
// ===========================================================================

/**
 * Get Book Demo Page
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getBookDemoPage = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo-page`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch book demo page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Book Demo Page
 * @param {Object} payload - Contains badgeText, title, description, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createBookDemoPage = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo-page`, {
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
      throw new Error(data.message || "Failed to create book demo page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Book Demo Page
 * @param {string} id - Book Demo Page ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateBookDemoPage = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo-page/${id}`, {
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
      throw new Error(data.message || "Failed to update book demo page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Book Demo Page
 * @param {string} id - Book Demo Page ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteBookDemoPage = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/book-demo-page/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete book demo page");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
