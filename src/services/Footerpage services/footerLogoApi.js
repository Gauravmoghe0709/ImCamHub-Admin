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
 * Get all Footer Logos (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with logos array
 */
export const getFooterLogo = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/logo`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch footer logo");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Footer Logo
 * @param {FormData} payload - Contains logo file and description
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFooterLogo = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/logo`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create footer logo");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Footer Logo
 * @param {string} id - Logo ID
 * @param {FormData} payload - Contains logo file and description
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFooterLogo = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/logo/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update footer logo");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Footer Logo
 * @param {string} id - Logo ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFooterLogo = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/logo/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete footer logo");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
