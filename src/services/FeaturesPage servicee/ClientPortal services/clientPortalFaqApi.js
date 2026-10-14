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
 * Get all Client Portal FAQs
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with FAQs array
 */
export const getAllClientPortalFaqs = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faqs`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal FAQs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Client Portal FAQ by ID
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with FAQ data
 */
export const getClientPortalFaqById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faqs/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Client Portal FAQ
 * @param {Object} payload - Contains question and answer
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createClientPortalFaq = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faqs`, {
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
      throw new Error(data.message || "Failed to create client portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Client Portal FAQ
 * @param {string} id - FAQ ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateClientPortalFaq = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faqs/${id}`, {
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
      throw new Error(data.message || "Failed to update client portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Client Portal FAQ
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteClientPortalFaq = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/faqs/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete client portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
