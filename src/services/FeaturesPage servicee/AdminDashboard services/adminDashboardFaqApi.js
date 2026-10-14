const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

// ===========================================================================
// FAQ HEADER — Service Methods
// ===========================================================================

/**
 * Get FAQ Header
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getFaqHeader = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq/header`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create FAQ Header
 * @param {Object} payload - Contains title, highlightedText, description
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFaqHeader = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq/header`, {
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
      throw new Error(data.message || "Failed to create FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update FAQ Header
 * @param {string} id - Header ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFaqHeader = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq/header/${id}`, {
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
      throw new Error(data.message || "Failed to update FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete FAQ Header
 * @param {string} id - Header ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFaqHeader = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq/header/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete FAQ header");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// ===========================================================================
// FAQ ITEMS — Service Methods
// ===========================================================================

/**
 * Get all FAQs
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getFaqs = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQs");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get FAQ by ID
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const getFaqById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create FAQ
 * @param {Object} payload - Contains question, answer
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFaq = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq`, {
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
      throw new Error(data.message || "Failed to create FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update FAQ
 * @param {string} id - FAQ ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFaq = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq/${id}`, {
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
      throw new Error(data.message || "Failed to update FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete FAQ
 * @param {string} id - FAQ ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFaq = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/faq/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete FAQ");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
