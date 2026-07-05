const jwt = require("jsonwebtoken")

const authMiddleware = async(req,res,next) => {
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader) {
            return res.status(401).json({
                success: false,
                msg: "No token created"
            });
        };
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch(err) {
        return res.status(401).json({
            success: false,
            msg: "Invalid token"
        });
    }
}

module.exports = authMiddleware;













