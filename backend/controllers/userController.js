const userService = require("../services/userService");
const userModel= require("../models/user");

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await userService.registerUser({ username, email, password });

    res.json({ message: "User registered successfully", userId: user._id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userService.loginUser({ email, password });

    req.session.userId = user._id;
    req.session.username = user.username;
    req.session.role = user.role;

    res.json({
      success:true,
      message: "Login successful",
      session: {
        userId: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.logout=async(req,res)=>{
  try{
    if (!req.session.userId) {
    return res.status(400).json({ message: "No user logged in" });
  }
  req.session.destroy((err)=>{
    if (err) {
      console.error("Error destroying session:", err);
      return res.status(500).json({ message: "Logout failed" });
    }
res.clearCookie("connect.sid", { path: "/" });

 return res.status(200).json({ message: "Logged out successfully" });
  })

  }
  catch(err){
 res.status(400).json({ message: err.message });
  }
}



exports.checkAuth = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.json({ success: true, loggedIn: false, session: null });
    }

    const user = await userModel.findById(req.session.userId);
    if (!user) {
      return res.json({ success: true, loggedIn: false, session: null });
    }

    if (user.status === "deactivated") {
      return req.session.destroy(() => {
        res.clearCookie("connect.sid", {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
        });

        return res.status(403).json({
          success: false,
          loggedIn: false,
          message: "Your account has been deactivated by the admin.",
        });
      });
    }

    return res.json({
      success: true,
      loggedIn: true,
      session: {
        userId: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Auth Check Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
