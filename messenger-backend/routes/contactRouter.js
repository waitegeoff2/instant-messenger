const { Router } = require("express");
const contactRouter = Router();
const contactController = require('../controllers/contactController')

//ADDING/DELETING FRIENDS

//send a friend request to that person. Going to enter email and FIND USER by that email. then put a friend request in their user model. 
    //chatRoomRouter.post('/:contactId')

//if friend request is accepted, add friend
chatRoomRouter.post('/addfriend', chatRoomController.addContact)

module.exports = contactRouter;