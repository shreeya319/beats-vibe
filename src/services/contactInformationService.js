import axios from "axios"

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

// ============================================================
// GET CONTACT INFORMATION
// ============================================================

export const getContactInformation = async () => {
    const response = await axios.get(API)

    return response.data
}
