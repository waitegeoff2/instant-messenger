const db = require('../db/chatRoomQueries')

async function getContacts(req, res, next) {
    try {
        //should give userId
        const userId = req.user.id;
        const contacts = await db.getContacts(userId)
        const requests = await db.getRequests(userId)
        res.json({ contacts: contacts, requests: requests })
    } catch (error) {
        next(error)
    }
}

async function getContactMessages(req, res, next) {
    //get messages btwn two users AND details about that friend
    const user2Id = req.params.messageId;
    try {
        //should give userId
        const userId = req.user.id;
        const user2Id = req.params.messageId;
        
        
        //res.json({ contacts: contacts, requests: requests })
    } catch (error) {
        next(error)
    }
}

async function sendMessage(req, res, next) {
    try {
        const userId = req.user.id;
        const user2Id = req.body.currentConvo;
        const messageContent = req.body.messageContent;
        await db.sendMessage(userId, user2Id, messageContent)
        res.json('Message sent.')
    } catch (error) {
        next(error)
    }
}

//

module.exports = {
    getContacts,
    getContactMessages,
    sendMessage
}