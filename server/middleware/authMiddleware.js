const jwt = require ("jsonwebtoken");

const authenticatedUser = (req, res, next) => {

    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({"msg": "Not authorized, Only Registered users are allowed"});
    }

    const token = authHeader.split(' ')[1]; // Extract the token part after "Bearer"

    try {
        const user = jwt.verify(token, "private_key");
        req.user = user;
        next();
    } catch (error) {
        return res.status(403).json({"msg": error.message});
    }

};

module.exports = {
    authenticatedUser
};