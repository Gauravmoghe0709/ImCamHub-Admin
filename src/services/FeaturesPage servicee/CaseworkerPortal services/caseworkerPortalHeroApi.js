const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAllCaseworkerPortalHeroes = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/hero`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal heroes");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Caseworker Portal Hero by ID
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with hero data
 */
export const getCaseworkerPortalHeroById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/hero/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch caseworker portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
export const createCaseworkerPortalHero = async (formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/hero`, {
      method: "POST",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create caseworker portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
export const updateCaseworkerPortalHero = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/hero/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update caseworker portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Caseworker Portal Hero
 * @param {string} id - Hero ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteCaseworkerPortalHero = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/hero/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete caseworker portal hero");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Toggle the status (isActive) of a Caseworker Portal Hero
 * @param {string} id - Hero ID
 * @param {boolean} isActive - New status value
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const toggleCaseworkerPortalHeroStatus = async (id, isActive, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/caseworker-portal/hero/${id}/status`, {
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
      throw new Error(data.message || "Failed to toggle caseworker portal hero status");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
