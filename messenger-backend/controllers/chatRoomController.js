const db = require('../db/chatRoomQueries')

async function getContacts(req, res, next) {
    try {
        //should give userId
        const current = req.session.passport.user;
        const userId = current.id;
        console.log(current)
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