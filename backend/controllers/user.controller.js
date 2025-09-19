const User = require("../models/user.model.js");

const getUsersForSidebar = async (req, res) => {
    try {
        const loggedInUserId = req.user._id;
        const loggedInUser = req.user;

        let allowedRoles = [];
        
        // Define role-based communication rules
        if (loggedInUser.role === 'ngo') {
            // NGOs can communicate with volunteers and admins
            allowedRoles = ['volunteer', 'admin'];
        } else if (loggedInUser.role === 'volunteer') {
            // Volunteers can communicate with NGOs and admins
            allowedRoles = ['ngo', 'admin'];
        } else if (loggedInUser.role === 'admin') {
            // Admins can communicate with everyone
            allowedRoles = ['volunteer', 'ngo', 'admin'];
        }

        // Find users with allowed roles, excluding the logged-in user
        const allUsers = await User.find({ 
            _id: { $ne: loggedInUserId },
            role: { $in: allowedRoles }
        }).select("-password");

        res.status(200).json(allUsers);
    } catch (error) {
        console.error("Error in getUsersForSidebar: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    getUsersForSidebar,
};