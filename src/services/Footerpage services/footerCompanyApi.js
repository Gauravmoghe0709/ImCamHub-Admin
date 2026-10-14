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
 * Get all Footer Companies (admin view)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with companies array
 */
export const getFooterCompany = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/company`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch footer companies");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Footer Company
 * @param {Object} payload - Contains sectionTitle, links array, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createFooterCompany = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/company`, {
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
      throw new Error(data.message || "Failed to create footer company");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Footer Company
 * @param {string} id - Company ID
 * @param {Object} payload - Contains sectionTitle, links array, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateFooterCompany = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/company/${id}`, {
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
      throw new Error(data.message || "Failed to update footer company");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Footer Company
 * @param {string} id - Company ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteFooterCompany = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/footer/company/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete footer company");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
