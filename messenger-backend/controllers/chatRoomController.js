const db = require('../db/chatRoomQueries')

async function getFriends(userId) {
    const current = req.session.passport.user;
    
}

async function getContacts(req, res, next) {
    try {
        //should give userId
        const current = req.session.passport.user;
        console.log(current)
        const friends = await db.getPosts(userId)
        res.json(friends)
    } catch (error) {
        next(error)
    }
}

//

module.exports = {
    getContacts,
}