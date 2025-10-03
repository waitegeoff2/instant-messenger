const db = require('../db/contactQueries')

async function sendRequest(req, res, next) {
    try {
        //should give userId
        console.trace(req.user.id)
        const senderId = req.user.id;
        const user2email = req.body.contactEmail; //??????
        // //find user 2's id given their email
        const receiverId = await db.findUserByEmail(user2email)
        
        //update both TOREQUEST AND FROMREQUEST
        await db.sendRequest(senderId, receiverId)

        res.json('Friend request sent.')
    } catch (error) {
        next(error)
    } 
}

async function addContact(req, res, next) {
    //UPDATE: MAYBE DONT NEED EMAIL ROUTE
   try {
        //should give userId
        console.trace(req.user.id)
        const user1Id = req.user.id;
        const user2Id = req.body.senderId;
        const requestId = req.body.requestId;
        console.trace(requestId)
        // const user2email = req.body.email; //??????
        // // //find user 2's id given their email
        // const user2Id = await db.findUserByEmail(user2email)
        console.trace(user1Id, user2Id)
        await db.addContact(user1Id, user2Id, requestId)
        res.json('Friend added.')
    } catch (error) {
        next(error)
    } 
}

module.exports = {
    addContact,
    sendRequest
}