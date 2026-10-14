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
 * Get all Our Solutions Headers (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with headers array
 */
export const getAllOurSolutionsHeaders = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch our solutions headers");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Our Solutions Header by ID
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with header data
 */
export const getOurSolutionsHeaderById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-header/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch our solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Our Solutions Header
 * @param {Object} payload - Contains title, highlighted_text, description, is_active
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createOurSolutionsHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-header`, {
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
      throw new Error(data.message || "Failed to create our solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an Our Solutions Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateOurSolutionsHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-header/${id}`, {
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
      throw new Error(data.message || "Failed to update our solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete an Our Solutions Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteOurSolutionsHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete our solutions header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Our Solutions Header status
 * @param {string} id - Header ID
 * @param {boolean} isActive - New active status
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleOurSolutionsHeaderStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions/our-header/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle our solutions header status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
