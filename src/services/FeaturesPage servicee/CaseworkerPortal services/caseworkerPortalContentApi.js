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
 * Get all Caseworker Portal Content records
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of content records
 */
export const getAllCaseworkerPortalContent = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Caseworker Portal Content by ID
 * @param {string} id - Content ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with content data
 */
export const getCaseworkerPortalContentById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Caseworker Portal Content with hero image upload
 * @param {FormData} formData - Contains all fields including hero_image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createCaseworkerPortalContent = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create caseworker portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Caseworker Portal Content with optional image upload
 * @param {string} id - Content ID
 * @param {FormData} formData - Contains fields to update, optionally includes hero_image file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateCaseworkerPortalContent = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update caseworker portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Caseworker Portal Content
 * @param {string} id - Content ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCaseworkerPortalContent = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete caseworker portal content");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (is_active) of a Caseworker Portal Content
 * @param {string} id - Content ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleCaseworkerPortalContentStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle caseworker portal content status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
