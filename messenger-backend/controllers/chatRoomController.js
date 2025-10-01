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
}

//

module.exports = {
    getContacts,
    getContactMessages
}