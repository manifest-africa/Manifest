import bcrypt from "bcryptjs";
import { User } from "../models/User.js";

export async function registerUser({ name, email, password }) {
    const passwordHash = await bcrypt.hash(password, 10);

    try {
        const user = await User.create({ name, email, passwordHash });
        return {
            id: user._id,
            name: user.name,
            email: user.email,
        };
    } catch (err) {
        if (err.code === 11000) {
            const conflict = new Error("An account with this email already exists");
            conflict.status = 409;
            throw conflict;
        }
        throw err;
    }
}

export async function loginUser({ email, password }) {
    const user = await User.findOne({ email }).select("+passwordHash");
    const ok = user && user.passwordHash && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) {
        const err = new Error("Invalid email or password");
        err.status = 401;
        throw err;
    }

    return { id: user._id, name: user.name, email: user.email };
}

export async function getUserById(id) {
    const user = await User.findById(id);

    if (!user) {
        const err = new Error("Not aunthenticated");
        err.status = 401;
        throw err;
    }

    return { id: user._id, name: user.name, email: user.email };
}