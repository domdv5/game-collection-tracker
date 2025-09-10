import User from "../models/user.js";

export const savedUser = async (username, email, password, googleId = null) => {
  const newUser = new User({
    username,
    email,
    password,
    googleId,
  });

  const savedUser = await newUser.save();

  return savedUser;
};

export const findUser = async (username, email) => {
  const foundUser = await User.findOne({
    $or: [{ username: username }, { email: email }],
  });

  return foundUser;
};
