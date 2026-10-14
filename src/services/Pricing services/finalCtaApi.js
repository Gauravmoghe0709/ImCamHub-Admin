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
 * Get all Final CTAs (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with Final CTAs array
 */
export const getAllFinalCtas = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/cta`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch Final CTAs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get Final CTA by ID
 * @param {string} id - Final CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with Final CTA data
 */
export const getFinalCtaById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/cta/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch Final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Final CTA
 * @param {FormData} payload - Contains form data including backgroundImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFinalCta = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/cta`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create Final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Final CTA
 * @param {string} id - Final CTA ID
 * @param {FormData} payload - Contains fields to update (including backgroundImage file if changed)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFinalCta = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/cta/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update Final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Final CTA
 * @param {string} id - Final CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFinalCta = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/pricing-page/cta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete Final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
