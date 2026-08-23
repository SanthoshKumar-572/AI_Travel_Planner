const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'tripwise_super_secret_jwt_key_2026_production');

      // Fetch user from token id (excluding password)
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'User account no longer exists. Please log in again.' });
      }

      next();
    } catch (error) {
      console.error('[Auth Middleware] Invalid token:', error.message);
      return res.status(401).json({ message: 'Session expired or invalid. Please log in again.' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Access denied. Please log in first.' });
  }
};

module.exports = { protect };
