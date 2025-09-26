const { Router } = require("express");
const chatRoomRouter = Router();
const chatRoomController = require('../controllers/chatRoomController')

//routes to get contact list and send/receive messages


//ADD THESE ROUTES****
//open chat room, get a list of your friends to populate the main page
//NEXT STEPS: seed db for two friends, see if you can pull them up using session cookies (with req into the chatroomcontroller)
//TEST THIS TO TEST SESSION (pull id from session variable and get friends)
    //chatRoomRouter.get('/', chatRoomRouter.getFriends)

//on pressing "send" button in chat. Post a new message to the db using your id and friends id (in sender and receiver respectively)
    // chatRoomRouter.post('/:contactId/new')

//get pull up details about that friend and your messages between each other
//use that friends id to return a list of messages sent and received from them (order most recent last)
    // chatRoomRouter.get('/:contactId')

//send a friend request to that person. Going to enter email and FIND USER by that email. then put a friend request in their user model. 
    //chatRoomRouter.post('/:contactId')


module.exports = chatRoomRouter;