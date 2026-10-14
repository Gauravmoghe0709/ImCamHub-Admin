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
 * Get all Sponsor Business Hero records
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of heroes
 */
export const getAllSponsorBusinessHeroes = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/sponsorbusiness/hero`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business heroes");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Sponsor Business Hero by ID
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with hero data
 */
export const getSponsorBusinessHeroById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/sponsorbusiness/hero/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Sponsor Business Hero with background image upload
 * @param {FormData} formData - Contains all fields including dashboardImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSponsorBusinessHero = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/sponsorbusiness/hero`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create sponsor business hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Sponsor Business Hero with optional image upload
 * @param {string} id - Hero ID
 * @param {FormData} formData - Contains fields to update, optionally includes dashboardImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSponsorBusinessHero = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/sponsorbusiness/hero/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update sponsor business hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Sponsor Business Hero
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSponsorBusinessHero = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/sponsorbusiness/hero/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete sponsor business hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (isActive) of a Sponsor Business Hero
 * @param {string} id - Hero ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleSponsorBusinessHeroStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/sponsorbusiness/hero/${id}/status`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ isActive }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to toggle sponsor business hero status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
