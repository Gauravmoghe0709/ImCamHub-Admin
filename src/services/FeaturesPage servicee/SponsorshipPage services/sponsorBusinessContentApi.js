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
 * Get all Sponsor Business Content records
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of content
 */
export const getAllSponsorBusinessContent = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Sponsor Business Content by ID
 * @param {string} id - Content ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with content data
 */
export const getSponsorBusinessContentById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Sponsor Business Content with hero image upload
 * @param {FormData} formData - Contains all fields including hero_image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSponsorBusinessContent = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create sponsor business content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Sponsor Business Content with optional image upload
 * @param {string} id - Content ID
 * @param {FormData} formData - Contains fields to update, optionally includes hero_image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSponsorBusinessContent = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update sponsor business content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Sponsor Business Content
 * @param {string} id - Content ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSponsorBusinessContent = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete sponsor business content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (is_active) of Sponsor Business Content
 * @param {string} id - Content ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleSponsorBusinessContentStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle sponsor business content status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
