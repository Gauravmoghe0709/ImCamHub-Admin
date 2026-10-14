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
 * Get all Sponsor Business CTAs (admin view - includes inactive CTAs)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with CTAs array
 */
export const getAllSponsorBusinessCtas = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cta`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business CTAs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Sponsor Business CTA by ID
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with CTA data
 */
export const getSponsorBusinessCtaById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cta/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Sponsor Business CTA
 * @param {Object} payload - Contains heading, highlightedText, description, buttonText, buttonLink, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSponsorBusinessCta = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cta`, {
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
      throw new Error(data.message || "Failed to create sponsor business CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Sponsor Business CTA
 * @param {string} id - CTA ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSponsorBusinessCta = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cta/${id}`, {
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
      throw new Error(data.message || "Failed to update sponsor business CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Sponsor Business CTA
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSponsorBusinessCta = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete sponsor business CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Sponsor Business CTA status
 * @param {string} id - CTA ID
 * @param {boolean} isActive - New active status
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleSponsorBusinessCtaStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cta/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle sponsor business CTA status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
