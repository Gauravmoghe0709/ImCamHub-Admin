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
 * Create a new Hero Section with image and optional video upload
 * @param {FormData} formData - Contains all fields including dashboardImage and optional heroVideo files
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createHeroSection = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/herosection`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create hero section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all Hero Sections
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of hero sections
 */
export const getAllHeroSections = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/herosection`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch hero sections");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific Hero Section by ID
 * @param {string} id - Hero Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with hero section data
 */
export const getHeroSectionById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/herosection/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch hero section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Hero Section
 * @param {string} id - Hero Section ID
 * @param {FormData} formData - Contains updated fields and optional dashboardImage and/or heroVideo files
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateHeroSection = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/herosection/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update hero section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Hero Section
 * @param {string} id - Hero Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteHeroSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/herosection/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete hero section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle Hero Section status (active/inactive)
 * @param {string} id - Hero Section ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleHeroSectionStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/home/herosection/${id}/status`, {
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
      throw new Error(data.message || "Failed to update hero section status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};