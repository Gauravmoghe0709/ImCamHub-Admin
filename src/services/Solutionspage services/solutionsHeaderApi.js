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
 * Get Solutions Header (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with header data
 */
export const getAdminSolutionsHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Solutions Header
 * @param {Object} payload - Contains title, description, is_active
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSolutionsHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/header`, {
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
      throw new Error(data.message || "Failed to create solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Solutions Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSolutionsHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/header/${id}`, {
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
      throw new Error(data.message || "Failed to update solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Solutions Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSolutionsHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Solutions Header status
 * @param {string} id - Header ID
 * @param {boolean} isActive - New active status
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleSolutionsHeaderStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/header/${id}/status`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ is_active: isActive }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to toggle solutions header status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
