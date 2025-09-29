const db = require('../db/contactQueries')

async function addContact(req, res, next) {
   try {
        //should give userId
        const user1Id = req.session.passport.user;
        const user2Id = req.body.userId; //??????
        console.log(current)
        await db.getPosts(user1Id, user2Id)
        res.json('Friend added.')
    } catch (error) {
        next(error)
    } 
}

module.exports = {
    addContact,
}