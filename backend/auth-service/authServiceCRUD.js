import { savedUser, findUser } from "./data-access/userDA.js";
import {
  loginUserSchema,
  registrarUsuarioSchema,
} from "../auth-service/schemas/authSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * Registers a new user with username, email, and password
 * @async
 * @function userRegister
 * @param {Object} userData - The user registration data
 * @param {string} userData.username - The username for the new user
 * @param {string} userData.email - The email address for the new user
 * @param {string} userData.password - The plain text password for the new user
 * @returns {Promise<Object>} A promise that resolves to the registered user object
 * @returns {string} returns.id - The unique identifier of the registered user
 * @returns {string} returns.username - The username of the registered user
 * @returns {string} returns.email - The email of the registered user
 * @throws {Error} When validation fails or user already exists
 */
export const userRegister = async ({ username, email, password }) => {
  const validation = registrarUsuarioSchema.safeParse({
    username,
    email,
    password,
  });

  if (!validation.success) {
    const errorMessagge = validation.error.issues[0].message;
    throw new Error(errorMessagge);
  }

  const existingUser = await findUser(username, email);
  if (existingUser) {
    throw new Error(
      "El usuario ya existe. Por favor, elige otro nombre de usuario o correo electrónico."
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const registeredUser = await savedUser(username, email, hashedPassword);

  return {
    id: registeredUser.id,
    username: registeredUser.username,
    email: registeredUser.email,
  };
};

/**
 * Authenticates a user by validating credentials and generating a JWT token
 * @async
 * @function loginUser
 * @param {Object} credentials - User login credentials
 * @param {string} credentials.username - The username for authentication
 * @param {string} credentials.password - The password for authentication
 * @returns {Promise<Object>} Authentication result object
 * @returns {Object} returns.usuario - User information
 * @returns {number} returns.usuario.id - User's unique identifier
 * @returns {string} returns.usuario.username - User's username
 * @returns {string} returns.usuario.email - User's email address
 * @returns {string} returns.token - JWT authentication token
 * @throws {Error} When validation fails, user is not found, or password is invalid
 * @description Validates input credentials using schema, verifies user existence,
 * compares password hash, and generates a JWT token with user ID and username
 */
export const loginUser = async ({ username, password }) => {
  const validation = loginUserSchema.safeParse({ username, password });

  if (!validation.success) {
    const errorMessagge = validation.error.issues[0].message;
    throw new Error(errorMessagge);
  }

  const user = await findUser(username);

  if (!user) {
    throw new Error(
      "Usuario no encontrado. Por favor, verifica tus credenciales."
    );
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Contraseña incorrecta. Por favor, intenta de nuevo.");
  }

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );

  return {
    usuario: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
    token,
  };
};

/**
 * Authenticates a user using Google OAuth token and returns user data with JWT token
 * @async
 * @function googleAuthLogin
 * @param {Object} params - The authentication parameters
 * @param {string} params.token - Google OAuth ID token to verify
 * @returns {Promise<Object>} Authentication result object
 * @returns {Object} returns.usuario - User information
 * @returns {string} returns.usuario.id - User's unique identifier
 * @returns {string} returns.usuario.username - User's username
 * @returns {string} returns.usuario.email - User's email address
 * @returns {string} returns.token - JWT token for application authentication
 * @throws {Error} Throws error if Google authentication fails or token verification fails
 * @description Verifies Google OAuth token, creates new user if doesn't exist, and generates JWT token for app authentication
 */
export const googleAuthLogin = async ({ token }) => {
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const { email, sub } = payload;

    let user = await findUser(null, email);

    if (!user) {
      const username = email.split("@")[0] + Math.floor(Math.random() * 1000);

      user = await savedUser(username, email, null, sub);
    }

    const appToken = jwt.sign(
      {
        id: user.id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      }
    );

    return {
      usuario: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      token: appToken,
    };
  } catch (error) {
    console.error("Error en autenticación Google:", error);
    throw new Error("Error en autenticación con Google");
  }
};
