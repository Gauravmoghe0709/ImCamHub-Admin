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
 * Get Sponsor Business Header
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with header data
 */
export const getSponsorBusinessHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Sponsor Business Header
 * @param {Object} payload - Contains title and description
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSponsorBusinessHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/header`, {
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
      throw new Error(data.message || "Failed to create sponsor business header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Sponsor Business Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSponsorBusinessHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/header/${id}`, {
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
      throw new Error(data.message || "Failed to update sponsor business header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Sponsor Business Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSponsorBusinessHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete sponsor business header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
