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

export async function login(credentials) {
    const data = await request("/api/auth/login", {
        method: "POST",
        body: credentials,
    });
    return data.user;
}

export async function register(input) {
    const data = await request("/api/auth/register", {
        method: "POST",
        body: input,
    });
    return data.user;
}

export async function logout() {
    await request("/api/auth/logout", { method: "POST" });
}