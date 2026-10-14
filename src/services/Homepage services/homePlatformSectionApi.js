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
 * Create a new Platform Section with image upload
 * @param {FormData} formData - Contains all fields including dashboardImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createPlatformSection = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/platform-section`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create platform section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all Platform Sections
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of platform sections
 */
export const getAllPlatformSections = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/platform-section`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch platform sections");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific Platform Section by ID
 * @param {string} id - Platform Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with platform section data
 */
export const getPlatformSectionById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/platform-section/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch platform section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Platform Section
 * @param {string} id - Platform Section ID
 * @param {FormData} formData - Contains updated fields and optional dashboardImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updatePlatformSection = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/platform-section/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update platform section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Platform Section
 * @param {string} id - Platform Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deletePlatformSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/platform-section/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete platform section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Platform Section status (active/inactive)
 * @param {string} id - Platform Section ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const togglePlatformSectionStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/platform-section/${id}/status`, {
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
      throw new Error(data.message || "Failed to update platform section status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
