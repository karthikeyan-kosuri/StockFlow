const User = require("../models/users");

const getUsers = async (req, res) => {
  console.log("Get Users endpoint hit");
  try {
    // Get the logged-in user's role and permissions from the JWT token (set by checkauth middleware)
    const userRole = req.user?.role;
    const userPermissions = req.user?.permissions;

    if (!userRole) {
      return res.status(401).json({ msg: "Unauthorized - Role not found" });
    }

    // Check if user has view permission for users
    const hasViewPermission = userPermissions?.users?.view === true;

    let users;

    // Super admin can view all users
    if (userRole === "super_admin") {
      users = await User.find().select("-password").sort({ createdAt: -1 });
    }
    // Admin can view only managers
    else if (userRole === "admin") {
      users = await User.find({ role: "manager" })
        .select("-password")
        .sort({ createdAt: -1 });
    }
    // Users with view permission can also view based on their role
    else if (hasViewPermission) {
      // If they have permission but are manager, they can view managers
      users = await User.find({ role: "manager" })
        .select("-password")
        .sort({ createdAt: -1 });
    }
    // No permission to view users
    else {
      return res
        .status(403)
        .json({ msg: "Forbidden - You don't have permission to view users" });
    }

    return res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({ msg: "Internal server error" });
  }
};

module.exports = { getUsers };
