const adminMiddleware = (req,res,next) => {
    try {
        if(req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                msg: "Only admin can perform this action",
            });
        }
        next();
    } catch(e) {
        return res.status(500).json({
            success: false,
            msg: "Server error"
        });
    }
};

module.exports = adminMiddleware;