const { Router } = require("express");
const loginRouter = Router();
const loginController = require('../controllers/loginController')

//add user
loginRouter.post('/newuser', loginController.addUser)

//log in
loginRouter.post(
      "/login", function(req, res, next) {
    passport.authenticate('local', function(err, user, info) {
        if (error) {
            return next(error); // Handle server errors
        }
        if (!user) {
            // Authentication failed
            return res.status(401).json({ message: info.message || 'Authentication failed' });
        }
        req.logIn(user, function(err) {
            if (err) {
                return next(err); // Handle session login errors
            }
            // Authentication successful and session established
            return res.json({ message: 'Login successful', user: user });
        });
    })(req, res, next);
});

//log out (passport adds a logout function to the req object)
loginRouter.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    // res.redirect("/");
    res.json({ message: 'logged out' });
  });
});

module.exports = loginRouter;