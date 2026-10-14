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
 * Get Sponsor Business FAQ Header
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with header data
 */
export const getSponsorBusinessFaqHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/faq-header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Sponsor Business FAQ Header
 * @param {Object} payload - Contains title and highlightedText
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSponsorBusinessFaqHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/faq-header`, {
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
      throw new Error(data.message || "Failed to create sponsor business FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Sponsor Business FAQ Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSponsorBusinessFaqHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/faq-header/${id}`, {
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
      throw new Error(data.message || "Failed to update sponsor business FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Sponsor Business FAQ Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSponsorBusinessFaqHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/faq-header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete sponsor business FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
