// module.exports = (req, res, next) => {
//   if (!req.session.userId) {
//     return res.status(401).json({ message: "Not authorized. Please login." });
//   }
//   next();
// };




const userModel = require("../models/user");


module.exports = async (req, res, next) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authorized. Please login." });
    }

    const user = await userModel.findById(req.session.userId);
    if (!user) {
      req.session.destroy(() => {
        res.clearCookie("connect.sid");
        return res.status(401).json({ message: "User not found. Please login again." });
      });
      return;
    }

    if (user.status === "deactivated") {
      return req.session.destroy(() => {
        res.clearCookie("connect.sid", {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
        });

        return res.status(403).json({
          message: "Your account has been deactivated by the admin.",
          loggedIn: false,
        });
      });
    }

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};