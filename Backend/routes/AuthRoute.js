const { Signup, Login, Logout } = require("../controllers/AuthController.js");
const { userVerification } = require("../middleware.js/AuthMiddleware.js");
const router = require("express").Router();

router.post("/signup", Signup);
router.post('/login', Login);
router.post('/logout', Logout);
router.post('/verify',userVerification);

module.exports = router;