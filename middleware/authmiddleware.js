const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {   
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Access Token required" });
        }
         
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
            algorithms: ["HS256"],
        });
    
        req.user = {
            id: decoded.sub,
            role: decoded.role,
        };
        
        next();
    }
    catch (error) {
        return res.status(401).json({ message: "Invalid Access Token" });
    }
};

const allowRoles = (...roles) => {
    return (req, res, next) => {
        if(!req.user){
            return res.status(401).json({ message: "Access Token required" });
        }

        if(!roles.includes(req.user.role)){
            return res.status(403).json({ message: "You do not have permission to access this resource" });
        }
        
        next();
    };

}; 



module.exports ={ protect , allowRoles};
