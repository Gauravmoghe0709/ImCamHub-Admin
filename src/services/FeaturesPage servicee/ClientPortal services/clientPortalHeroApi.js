const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

/**
 * Get all Client Portal Heroes
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with heroes array
 */
export const getAllClientPortalHeroes = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/clientportal/hero`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal heroes");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Client Portal Hero by ID
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with hero data
 */
export const getClientPortalHeroById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/clientportal/hero/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch client portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Client Portal Hero
 * Requires: title, description, backgroundImage (file), isActive (optional, default true), sortOrder (optional, default 1)
 * @param {FormData} formData - Form data containing title, description, dashboardImage file, isActive, sortOrder
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with created hero data
 */
export const createClientPortalHero = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/clientportal/hero`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create client portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Client Portal Hero
 * Image (dashboardImage) is optional - if not provided, existing image is preserved
 * @param {string} id - Hero ID
 * @param {FormData} formData - Form data containing title, description, dashboardImage (optional), isActive, sortOrder
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with updated hero data
 */
export const updateClientPortalHero = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/clientportal/hero/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update client portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Client Portal Hero
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteClientPortalHero = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/clientportal/hero/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete client portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (isActive) of a Client Portal Hero
 * @param {string} id - Hero ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleClientPortalHeroStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/clientportal/hero/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle client portal hero status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
