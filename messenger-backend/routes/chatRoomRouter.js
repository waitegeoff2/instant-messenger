const { Router } = require("express");
const chatRoomRouter = Router();
const chatRoomController = require('../controllers/chatRoomController')
const passport = require("passport");
require('../config/passport');

//routes populate chat room and send/receive messages

//LOADING PAGE

    chatRoomRouter.get('/user', passport.authenticate('jwt', { session: false }), chatRoomController.getUserDetails)

//ADD THESE ROUTES****
//open chat room, get a list of your friends and friend requests to populate the main page
    chatRoomRouter.get('/', passport.authenticate('jwt', { session: false }), chatRoomController.getContacts)

    //get messages AND details about friend (screen name, pic, etc.)
    //might need PARAMS
    chatRoomRouter.get('/messages/:messageId', passport.authenticate('jwt', { session: false }), chatRoomController.getContactMessages)

//SENDING MESSAGES

//on pressing "send" button in chat. Post a new message to the db using your id and friends id (in sender and receiver respectively)
    chatRoomRouter.post('/newmessage', passport.authenticate('jwt', { session: false }), chatRoomController.sendMessage)


module.exports = chatRoomRouter;