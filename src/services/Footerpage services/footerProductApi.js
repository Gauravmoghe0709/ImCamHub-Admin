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
 * Get all Footer Products (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with products array
 */
export const getFooterProduct = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/product`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch footer products");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Footer Product
 * @param {Object} payload - Contains sectionTitle, links array, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFooterProduct = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/product`, {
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
      throw new Error(data.message || "Failed to create footer product");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Footer Product
 * @param {string} id - Product ID
 * @param {Object} payload - Contains sectionTitle, links array, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFooterProduct = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/product/${id}`, {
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
      throw new Error(data.message || "Failed to update footer product");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Footer Product
 * @param {string} id - Product ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFooterProduct = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/product/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete footer product");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
