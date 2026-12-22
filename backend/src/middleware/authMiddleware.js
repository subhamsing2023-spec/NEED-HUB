const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function authenticate(req, res, next, optional) {
  const token = req.cookies?.token;
  if (!token) {
    if (optional) {
      req.user = null;
      return next();
    }
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    if (optional) {
      req.user = null;
      return next();
    }
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }

  const user = await User.findById(decoded.id);
  if (!user || !user.isActive) {
    if (optional) {
      req.user = null;
      return next();
    }
    return res.status(401).json({ success: false, message: 'Account unavailable' });
  }
  req.user = user;
  return next();
}

const auth = (req, res, next) => authenticate(req, res, next, false);
auth.optional = (req, res, next) => authenticate(req, res, next, true);

module.exports = auth;
