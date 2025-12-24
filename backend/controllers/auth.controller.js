import User from "../models/user.model.js";

export const login = async (req, res) => {
  try {
    const { fullName, userName, password, confirmPassword, gender } = req.body;

    if(password !== confirmPassword) {
      return res.status(400).json({ error: "Passwords don't match" });

      const user = await User.findOne({ userName });

      if(user) {
        return res.status(400).json({ error: "User already exists" });
      } 
    }
  } catch (error) {}
};

export const logout = (req, res) => {
  console.log("logoutUser");
};

export const signup = (req, res) => {
  console.log("signupUser");
};
