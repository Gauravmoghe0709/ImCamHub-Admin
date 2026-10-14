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
 * Get all Client Portal CTAs (admin view - includes inactive CTAs)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with CTAs array
 */
export const getAllClientPortalCtas = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cta`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal CTAs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Client Portal CTA by ID
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with CTA data
 */
export const getClientPortalCtaById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cta/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Client Portal CTA
 * @param {Object} payload - Contains heading, description, buttonText, buttonLink, isActive, highlightedText (optional)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createClientPortalCta = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cta`, {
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
      throw new Error(data.message || "Failed to create client portal CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Client Portal CTA
 * @param {string} id - CTA ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateClientPortalCta = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cta/${id}`, {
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
      throw new Error(data.message || "Failed to update client portal CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Client Portal CTA
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteClientPortalCta = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete client portal CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Client Portal CTA Status
 * @param {string} id - CTA ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleClientPortalCtaStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/cta/${id}/status`, {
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
      throw new Error(data.message || "Failed to update client portal CTA status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
