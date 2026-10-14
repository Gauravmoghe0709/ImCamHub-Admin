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
 * Get all Caseworker Portal FAQs
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getAllCaseworkerPortalFaqs = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faqs`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal FAQs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Caseworker Portal FAQ by ID
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getCaseworkerPortalFaqById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faqs/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create Caseworker Portal FAQ
 * @param {Object} payload - {question, answer}
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCaseworkerPortalFaq = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faqs`, {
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
      throw new Error(data.message || "Failed to create caseworker portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update Caseworker Portal FAQ
 * @param {string} id - FAQ ID
 * @param {Object} payload - Fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCaseworkerPortalFaq = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faqs/${id}`, {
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
      throw new Error(data.message || "Failed to update caseworker portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete Caseworker Portal FAQ
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCaseworkerPortalFaq = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/faqs/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete caseworker portal FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
