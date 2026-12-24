export function requireAuth (req, res, next) {
    if(!req.session.userId) {
        const err = new Error("Not authenticated");
        err.status = 401;
        return next(err);
    }

    next();
}