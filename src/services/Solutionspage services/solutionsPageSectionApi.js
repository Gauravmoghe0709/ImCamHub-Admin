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
 * Get all Solutions Page sections (admin view - includes inactive sections)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with sections array
 */
export const getAllSolutionsPageSections = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions-page`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch solutions page sections");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Solutions Page section by ID
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with section data
 */
export const getSolutionsPageSectionById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions-page/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch solutions page section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Solutions Page section
 * @param {FormData} payload - Contains title, description, badge_text, highlighted_title, backgroundImage file, stats, is_active, display_order
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSolutionsPageSection = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions-page`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create solutions page section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Solutions Page section
 * @param {string} id - Section ID
 * @param {FormData} payload - Contains fields to update (including backgroundImage file if changed)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSolutionsPageSection = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions-page/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update solutions page section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Solutions Page section
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSolutionsPageSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions-page/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete solutions page section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Solutions Page section status
 * @param {string} id - Section ID
 * @param {boolean} isActive - New active status
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleSolutionsPageSectionStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/solutions-page/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle solutions page section status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
