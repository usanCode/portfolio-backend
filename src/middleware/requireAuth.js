


const passport = require("passport");

function requireAuth(req, res, next) {
    passport.authenticate("jwt", { session: false }, (err, user) => {

        if (err) return next(err);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        req.user = user; // the logged-in user, available in controllers
        next();

    })(req, res, next);
}

module.exports = requireAuth;
