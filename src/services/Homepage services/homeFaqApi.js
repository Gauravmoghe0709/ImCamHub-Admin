const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

// =====================================================
// FAQ Section APIs
// =====================================================

/**
 * Get the FAQ section
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with section data
 */
export const getFaqSection = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new FAQ section
 * @param {Object} data - Contains badgeText, title, highlightedText
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFaqSection = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to create FAQ section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing FAQ section
 * @param {string} id - Section ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFaqSection = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to update FAQ section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a FAQ section
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFaqSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete FAQ section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// =====================================================
// FAQ Items APIs
// =====================================================

/**
 * Get all FAQ items
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of FAQs
 */
export const getAllFaqs = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/items`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ items");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific FAQ item by ID
 * @param {string} id - FAQ item ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with FAQ data
 */
export const getFaqById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/items/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ item");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new FAQ item
 * @param {Object} data - Contains question, answer, displayOrder, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFaq = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/items`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to create FAQ item");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing FAQ item
 * @param {string} id - FAQ item ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFaq = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/items/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to update FAQ item");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a FAQ item
 * @param {string} id - FAQ item ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFaq = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/items/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete FAQ item");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// =====================================================
// FAQ CTA APIs
// =====================================================

/**
 * Get the FAQ CTA
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with CTA data
 */
export const getFaqCta = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/cta`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch FAQ CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new FAQ CTA
 * @param {Object} data - Contains title, description, email, phone, ctaText, ctaLink
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFaqCta = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/cta`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to create FAQ CTA");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing FAQ CTA
 * @param {string} id - CTA ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFaqCta = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/cta/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to update FAQ CTA");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a FAQ CTA
 * @param {string} id - CTA ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFaqCta = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/faq/cta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete FAQ CTA");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
