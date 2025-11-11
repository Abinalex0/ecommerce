
module.exports = (req, res, next) => {
  if (!req.session || !req.session.adminId) {
    console.log(" Unauthorized - No admin session found");
    return res.status(401).json({ message: "Unauthorized: Admin not logged in" });
  }

  console.log(" Admin authenticated:", req.session.adminId);
    next();
};
