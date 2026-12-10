

const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const { Strategy: JwtStrategy, ExtractJwt } = require("passport-jwt");
const bcrypt = require("bcryptjs");
const userModel = require("../models/userModel");
const { JWT_SECRET } = require("./env");

// 1. Login: check email + password
passport.use(
    new LocalStrategy(
        { usernameField: "email", session: false },
        async (email, password, done) => {
            try {
                const user = await userModel.findByEmail(email.toLowerCase().trim());

                if (!user) {
                    return done(null, false, { message: "Invalid email or password" });
                }

                const match = await bcrypt.compare(password, user.password);

                if (!match) {
                    return done(null, false, { message: "Invalid email or password" });
                }

                const { password: _hidden, ...safeUser } = user;
                return done(null, safeUser);

            } catch (err) {
                return done(err);
            }
        }
    )
);

// 2. Protected routes: check the token
passport.use(
    new JwtStrategy(
        {
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: JWT_SECRET
        },
        async (payload, done) => {
            try {
                const user = await userModel.findById(payload.id);

                if (!user) return done(null, false);

                return done(null, user);

            } catch (err) {
                return done(err);
            }
        }
    )
);

module.exports = passport;
