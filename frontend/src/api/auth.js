import { request, ApiError } from "./client.js";

export async function fetchMe() {
    try {
        const data = await request("/api/auth/me");
        return data.user;
    } catch (err) {
        if (err instanceof ApiError && err.status === 401) return null;
        throw err;
    }
}