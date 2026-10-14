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
 * Get all Client Portal Content records
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of content records
 */
export const getAllClientPortalContent = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Client Portal Content by ID
 * @param {string} id - Content ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with content data
 */
export const getClientPortalContentById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Client Portal Content with hero image upload
 * @param {FormData} formData - Contains all fields including hero_image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createClientPortalContent = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create client portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Client Portal Content with optional image upload
 * @param {string} id - Content ID
 * @param {FormData} formData - Contains fields to update, optionally includes hero_image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateClientPortalContent = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update client portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Client Portal Content
 * @param {string} id - Content ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteClientPortalContent = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete client portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (is_active) of a Client Portal Content
 * @param {string} id - Content ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleClientPortalContentStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/ClientPortal/${id}/status`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ is_active: isActive }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to toggle client portal content status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
