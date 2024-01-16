const jwt = require("jsonwebtoken");

// This function checks if the user logged in
const authentication = (req, res, next) => {
  
  try {
    console.log(req.headers.authorization);
    if (!req.headers.authorization) {

      return res.status(403).json({
        success: false,
        message: `Forbidden`,
      });
    }
    const token = req.headers.authorization.split(" ").pop();
    jwt.verify(token, process.env.SECRET, (err, result) => {
      if (err) {
        res.status(403).json({
          success: false,
          message: `the token is invalid or expired, please login`,
        });
      } else {
        console.log("result:", result);
        req.token = result;

        next();
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: `Server Error`,
      error: err.message,
    });
  }
};

module.exports = authentication;