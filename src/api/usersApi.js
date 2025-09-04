import axios from "axios";

const backendBase = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
    baseURL: backendBase,
    timeout: 10_000,
});

// Helper to fetch from dummyjson (fallback)
async function fetchDummyAllUsers() {
    const resp = await axios.get("https://dummyjson.com/users?limit=0");
    return resp.data?.users ?? [];
}

/**
 * Search users with backend or fallback to dummyjson
 */
export async function searchUsers(keyword) {
    if (!keyword || keyword.length < 1) return [];

    try {
        // Call backend search endpoint
        const resp = await apiClient.get(`/users/search`, {
            params: { keyword }  // Changed from 'query' to 'keyword' to match backend
        });
        return Array.isArray(resp.data) ? resp.data : [];
    } catch (error) {
        console.error("Error searching users:", error);
        // Fallback to dummyjson
        const users = await fetchDummyAllUsers();
        const q = keyword.toLowerCase();
        return users.filter((u) => {
            const first = String(u.firstName ?? "").toLowerCase();
            const last = String(u.lastName ?? "").toLowerCase();
            const ssn = String(u.ssn ?? "").toLowerCase();
            return first.includes(q) || last.includes(q) || ssn.includes(q);
        });
    }
}

/**
 * Get user by ID or email
 */
export async function getUserByIdOrEmail(identifier) {
    try {
        // First try as ID
        try {
            const resp = await apiClient.get(`/users/${identifier}`);
            return resp.data;
        } catch (idError) {
            // If not found by ID, try by email
            if (idError.response?.status === 404) {
                const resp = await apiClient.get(`/users/email/${identifier}`);
                return resp.data;
            }
            throw idError;
        }
    } catch (error) {
        console.error("Error fetching user:", error);
        // Fallback to dummyjson
        const users = await fetchDummyAllUsers();
        const target = String(identifier).toLowerCase();
        return users.find(
            (u) =>
                String(u.id).toLowerCase() === target ||
                String(u.email ?? "").toLowerCase() === target
        );
    }
}

/**
 * Load users from external API
 */
export async function loadUsers() {
    try {
        const response = await apiClient.post('/users/load');
        return response.data;
    } catch (error) {
        console.error("Error loading users:", error);
        throw error;
    }
}

// import axios from "axios";

// /**
//  * This module will use backend if REACT_APP_API_BASE_URL is set.
//  * Otherwise fetches from dummyjson and performs client-side filtering.
//  */

// const backendBase = process.env.REACT_APP_API_BASE_URL?.replace(/\/$/, "");

// const apiClient = axios.create({
//     baseURL: backendBase || undefined,
//     timeout: 10_000,
// });

// // Helper to fetch from dummyjson
// async function fetchDummyAllUsers() {
//     const resp = await axios.get("https://dummyjson.com/users?limit=0"); // limit=0 returns all? if not, fallback
//     // dummyjson returns { users: [...], total, skip, limit }
//     return resp.data?.users ?? resp.data;
// }

// /**
//  * searchUsers(query) - tries backend endpoint: GET /users/search?query=...
//  * If backend not configured, it will fetch dummyjson users and filter on firstName, lastName, ssn
//  */
// export async function searchUsers(query) {
//     if (!query || query.length < 1) return [];

//     // if backend configured, call its search endpoint
//     if (backendBase) {
//         const resp = await apiClient.get(`/users/search`, {
//             params: { query },
//         });
//         return resp.data;
//     }

//     // fallback to dummyjson
//     const users = await fetchDummyAllUsers();
//     const q = query.toLowerCase();
//     return users.filter((u) => {
//         const first = String(u.firstName ?? "").toLowerCase();
//         const last = String(u.lastName ?? "").toLowerCase();
//         const ssn = String(u.ssn ?? "").toLowerCase();
//         return first.includes(q) || last.includes(q) || ssn.includes(q);
//     });
// }

// /**
//  * getUserByIdOrEmail - If backend available, call /users/{idOrEmail}
//  * Otherwise fetch dummyjson all users and find by id or email
//  */
// export async function getUserByIdOrEmail(idOrEmail) {
//     if (backendBase) {
//         const resp = await apiClient.get(`/users/${encodeURIComponent(idOrEmail)}`);
//         return resp.data;
//     }

//     const users = await fetchDummyAllUsers();
//     const target = String(idOrEmail).toLowerCase();
//     return users.find(
//         (u) =>
//             String(u.id).toLowerCase() === target ||
//             String(u.email ?? "").toLowerCase() === target
//     );
// }
