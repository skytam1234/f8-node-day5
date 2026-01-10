const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const secret = require("../config/jwt");
const userModel = require("../models/user.model");
const { ACCESS_TOKEN_TTL_SECONDS } = require("../config/constants");
const register = async (req, res) => {
  const { email, password } = req.body;
  if (email == void 0 || password == void 0) {
    return res.error({ message: "Unprocessable Entity" }, 422);
  }
  const existEmail = await userModel.checkEmailExist(email);
  if (existEmail) return res.error({ message: "email is existed " }, 400);
  const passwordEncode = crypto
    .createHash("md5")
    .update(password)
    .digest("hex");
  const insert_id = await userModel.create(email, passwordEncode);
  const user = await userModel.findOne(insert_id);
  const payload = {
    sub: insert_id,
    exp: Date.now() + ACCESS_TOKEN_TTL_SECONDS * 100,
  };
  const token = jwt.sign(payload, secret.secret_verified_email);
  return res.success(user, 201, {
    token,
    token_ttl: ACCESS_TOKEN_TTL_SECONDS * 1000,
  });
};
const login = async (req, res) => {
  const { email, password } = req.body;
  if (email == void 0 || password == void 0) {
    return res.error({ message: "Unprocessable Entity" }, 422);
  }
  const passwordEncode = crypto
    .createHash("md5")
    .update(password)
    .digest("hex");
  const user = await userModel.findByEmailByPassWord(email, passwordEncode);
  if (!user) {
    return res.error({ message: "Unauthorized" }, 401);
  }
  const payload = {
    sub: user.id,
    exp: Date.now() + ACCESS_TOKEN_TTL_SECONDS * 1000,
  };
  const token = jwt.sign(payload, secret.secret_auth);
  return res.success(user, 200, {
    access_token: token,
    access_token_ttl: ACCESS_TOKEN_TTL_SECONDS * 1000,
  });
};
const getCurrentUser = (req, res) => {
  const user = req.user;
  return res.success(user, 200);
};
module.exports = { login, register, getCurrentUser };
