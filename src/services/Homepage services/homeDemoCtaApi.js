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
 * Get all Demo CTA sections
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of demo CTA sections
 */
export const getAllDemoCtaSections = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/demo-cta`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch demo CTA sections");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Demo CTA section with background image upload
 * @param {FormData} formData - Contains all fields including backgroundImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createDemoCtaSection = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/demo-cta`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create demo CTA section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Demo CTA section with optional background image upload
 * @param {string} id - Demo CTA section ID
 * @param {FormData} formData - Contains fields to update, optionally includes backgroundImage file
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateDemoCtaSection = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/demo-cta/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update demo CTA section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Demo CTA section
 * @param {string} id - Demo CTA section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteDemoCtaSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/demo-cta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete demo CTA section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
