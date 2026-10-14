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
 * Get all Sponsor Business Cards (admin view - includes inactive cards)
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with cards array
 */
export const getAllSponsorBusinessCards = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cards`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business cards");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a single Sponsor Business Card by ID
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend with card data
 */
export const getSponsorBusinessCardById = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cards/${id}`, {
      method: "GET",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch sponsor business card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new Sponsor Business Card
 * @param {Object} payload - Contains title, description, displayOrder, isActive
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const createSponsorBusinessCard = async (payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cards`, {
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
      throw new Error(data.message || "Failed to create sponsor business card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a Sponsor Business Card
 * @param {string} id - Card ID
 * @param {Object} payload - Contains fields to update
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const updateSponsorBusinessCard = async (id, payload, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cards/${id}`, {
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
      throw new Error(data.message || "Failed to update sponsor business card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a Sponsor Business Card
 * @param {string} id - Card ID
 * @param {string} token - JWT token for authorization
 * @returns {Promise<Object>} Response from backend
 */
export const deleteSponsorBusinessCard = async (id, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/SponsorBusiness/cards/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete sponsor business card");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
