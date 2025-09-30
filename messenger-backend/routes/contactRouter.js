const { Router } = require("express");
const contactRouter = Router();
const contactController = require('../controllers/contactController')
const passport = require("passport");
require('../config/passport');

//ADDING/DELETING FRIENDS

//send a friend request to that person. Going to enter email and FIND USER by that email. then put a friend request in their user model. 
    //chatRoomRouter.post('/:contactId')
contactRouter.post('/request', passport.authenticate('jwt', { session: false }), contactController.sendRequest)

//if friend request is accepted, add friend. try this with jwt tokens
contactRouter.post('/addfriend', passport.authenticate('jwt', { session: false }), contactController.addContact)

module.exports = contactRouter;