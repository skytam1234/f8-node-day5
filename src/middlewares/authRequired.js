const crypto = require("crypto");
const secret = require("../config/jwt");
const { ERROR_MESSAGES, HTTP_STATUS } = require("../config/constants");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const authRequired = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.error(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  const accessToken = authHeader.replace("Bearer ", "").trim();
  if (!accessToken) {
    return res.error(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  const tokenParts = accessToken.split(".");
  if (tokenParts.length !== 3) {
    return res.error(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  const payload = jwt.verify(accessToken, secret.secret_auth);
  console.log(payload);
  console.log(payload.exp < Date.now());

  if (!payload.exp || payload.exp < Date.now()) {
    return res.error(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  const currentUser = await userModel.findOne(payload.sub);

  if (!currentUser) {
    return res.error(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  req.user = currentUser;

  next();
};

module.exports = authRequired;
