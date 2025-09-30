const db = require('../db/chatRoomQueries')

async function getContacts(req, res, next) {
    try {
        //should give userId
        const userId = req.user.id;
        console.log(userId)
        const friends = await db.getContacts(userId)
        res.json(friends)
    } catch (error) {
        next(error)
    }
}

//

module.exports = {
    getContacts,
}