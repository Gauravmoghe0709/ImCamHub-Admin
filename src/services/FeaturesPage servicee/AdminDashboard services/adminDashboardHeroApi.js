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
 * Get all Admin Dashboard Hero records
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of heroes
 */
export const getAllAdminDashboardHeroes = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/hero`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch admin dashboard heroes");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Admin Dashboard Hero by ID
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with hero data
 */
export const getAdminDashboardHeroById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/hero/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch admin dashboard hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Admin Dashboard Hero with background image upload
 * @param {FormData} formData - Contains all fields including dashboardImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createAdminDashboardHero = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/hero`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create admin dashboard hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Admin Dashboard Hero with optional image upload
 * @param {string} id - Hero ID
 * @param {FormData} formData - Contains fields to update, optionally includes dashboardImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateAdminDashboardHero = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/hero/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update admin dashboard hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete an Admin Dashboard Hero
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteAdminDashboardHero = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/hero/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete admin dashboard hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (isActive) of an Admin Dashboard Hero
 * @param {string} id - Hero ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleAdminDashboardHeroStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/hero/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle admin dashboard hero status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
