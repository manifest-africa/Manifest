import { getUserById, loginUser, registerUser } from "../services/auth.services.js";

export async function register(req, res) {
    const user = await registerUser(req.body);
    res.status(201).json({ user });
}

export async function login(req, res) {
    const user = await loginUser(req.body);

    await new Promise((resolve, reject) => {
        req.session.regenerate((err) => (err ? reject(err) : resolve()));
    });

    req.session.userId = user.id;

    await new Promise((resolve, reject) => {
        req.session.save((err) => (err ? reject(err) : resolve()));
    });

    res.json({ user });
}

export async function me(req, res) {
    const user = await getUserById(req.session.userId);
    res.json({ user });
}

export async function logout(req, res) {
    await new Promise((resolve, reject) => {
        req.session.destroy((err) => (err ? reject(err) : resolve()));
    });

    res.clearCookie("sid");
    res.status(204).end();
}