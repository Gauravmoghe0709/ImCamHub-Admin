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
 * @returns {Promise<Object>} Response from backend with CTAs array
 */
export const getAllFinalCtas = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/final-cta`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch final CTAs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Final CTA by ID
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with CTA data
 */
export const getFinalCtaById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/final-cta/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Final CTA
 * @param {FormData} payload - Contains heading, highlighted_text, description, button_text, button_link, backgroundImage file, is_active
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFinalCta = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/final-cta`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Final CTA
 * @param {string} id - CTA ID
 * @param {FormData} payload - Contains fields to update (including backgroundImage file if changed)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFinalCta = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/final-cta/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Final CTA
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFinalCta = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/final-cta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete final CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
