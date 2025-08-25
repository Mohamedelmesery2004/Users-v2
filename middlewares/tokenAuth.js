const jwt = require('jsonwebtoken');
const HTTPStatus = require("../Utiles/HTTPStatus");

const tokenAuth = (req, res, next) => {
    const authHeader = req.headers['authorization']|| req.headers['Authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ status: HTTPStatus.FAIL, message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ status: HTTPStatus.FAIL, message: 'Invalid token' });
    }
}

module.exports = tokenAuth;