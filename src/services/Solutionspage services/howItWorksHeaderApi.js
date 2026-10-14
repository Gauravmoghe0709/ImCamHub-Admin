const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

/**
 * Get all How It Works Headers (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with headers array
 */
export const getHowItWorksHeaders = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch how it works headers");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new How It Works Header
 * @param {Object} payload - Contains title, highlighted_text, description
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createHowItWorksHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/header`, {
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
      throw new Error(data.message || "Failed to create how it works header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a How It Works Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateHowItWorksHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/header/${id}`, {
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
      throw new Error(data.message || "Failed to update how it works header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a How It Works Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteHowItWorksHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/how-it-works/header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete how it works header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
