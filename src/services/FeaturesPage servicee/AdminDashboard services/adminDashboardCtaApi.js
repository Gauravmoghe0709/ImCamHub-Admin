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
 * Get all Feature Page CTAs
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAllFeaturePageCtas = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/admin-dashboard/cta`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch CTAs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get Feature Page CTA by ID
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getFeaturePageCtaById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/admin-dashboard/cta/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Feature Page CTA
 * @param {Object} payload - Contains title, highlightedText, description, ctaText, ctaLink
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFeaturePageCta = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/admin-dashboard/cta`, {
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
      throw new Error(data.message || "Failed to create CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Feature Page CTA
 * @param {string} id - CTA ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFeaturePageCta = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/admin-dashboard/cta/${id}`, {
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
      throw new Error(data.message || "Failed to update CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Feature Page CTA
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFeaturePageCta = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/admin-dashboard/cta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
