const db = require('../db/contactQueries')

async function addContact(req, res, next) {
   try {
        //should give userId
        console.trace(req.user)
        // const user1Id = req.session.passport.user;
        // const user2email = req.body.email; //??????
        // //find user 2's id given their email
        // const user2Id = await db.findUserByEmail(user2email)
        // await db.addContact(user1Id, user2Id)
        // res.json('Friend added.')
    } catch (error) {
        next(error)
    } 
}

module.exports = {
    addContact,
}