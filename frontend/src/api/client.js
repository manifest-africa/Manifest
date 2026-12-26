const BASE_URL = import.meta.env.VITE_API_URL;

export class ApiError extends Error {
    constructor(status, message, details) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

export async function request(path, { method = "GET", body } = {}) {
    const res = await fetch(BASE_URL + path, {
        method,
        headers: body ? { "Content-Type": "application/json" } : {},
        credentials: "include",
        body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 204) return null;

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new ApiError(
            res.status,
            data?.error ?? "Request failed",
            data?.details
        );
    }

    return data;
}