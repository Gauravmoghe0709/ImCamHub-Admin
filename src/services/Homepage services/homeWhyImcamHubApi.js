const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Get authorization headers with Bearer token
 */
const getAuthHeaders = (token) => {
  return {
    Authorization: `Bearer ${token}`,
  };
};

// =====================================================
// Why ImCam Hub Section APIs
// =====================================================

/**
 * Get the Why ImCam Hub section
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with section data
 */
export const getWhyImcamHubSection = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch why imcam hub section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Why ImCam Hub section
 * @param {Object} data - Contains badgeText, title, highlightedTitle, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createWhyImcamHubSection = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to create why imcam hub section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Why ImCam Hub section
 * @param {string} id - Section ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateWhyImcamHubSection = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to update why imcam hub section");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Why ImCam Hub section
 * @param {string} id - Section ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteWhyImcamHubSection = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete why imcam hub section");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// =====================================================
// Why ImCam Hub Cards APIs
// =====================================================

/**
 * Get all Why ImCam Hub Cards
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with array of cards
 */
export const getAllWhyImcamHubCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub/cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch why imcam hub cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific Why ImCam Hub Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with card data
 */
export const getWhyImcamHubCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub/cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch why imcam hub card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Why ImCam Hub Card
 * @param {Object} data - Contains title, description, displayOrder, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createWhyImcamHubCard = async (data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub/cards`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to create why imcam hub card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Update an existing Why ImCam Hub Card
 * @param {string} id - Card ID
 * @param {Object} data - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateWhyImcamHubCard = async (id, data, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub/cards/${id}`, {
      method: "PUT",
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to update why imcam hub card");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Why ImCam Hub Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteWhyImcamHubCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/why-imcam-hub/cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete why imcam hub card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
