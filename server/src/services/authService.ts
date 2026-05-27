import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/User";


// Generate JWT Token
export const generateToken = (
  id: string
) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    }
  );
};


// Register User Service
export const registerUserService =
  async (
    username: string,
    email: string,
    password: string
  ) => {
    // Check existing user
    const existingUser =
      await User.findOne({
        email,
      });

    if (existingUser) {
      throw new Error(
        "User already exists"
      );
    }

    // Hash password
    const salt =
      await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );

    // Create user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    // Generate token
    const token = generateToken(
      user._id.toString()
    );

    return {
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
      },
    };
  };


// Login User Service
export const loginUserService =
  async (
    email: string,
    password: string
  ) => {
    // Find user
    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      throw new Error(
        "Invalid credentials"
      );
    }

    // Compare password
    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      throw new Error(
        "Invalid credentials"
      );
    }

    // Generate token
    const token = generateToken(
      user._id.toString()
    );

    return {
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
      },
    };
  };


// Get Current User Service
export const getCurrentUserService =
  async (userId: string) => {
    const user =
      await User.findById(
        userId
      ).select("-password");

    if (!user) {
      throw new Error(
        "User not found"
      );
    }

    return user;
  };