const db = require('../db/profileQueries')

async function updateProfile(req, res, next) {
    try {
        const userId = req.user.id
        const age = parseInt(req.body.age)
        const bio = req.body.bio
        const screenName = req.body.screenname 
        console.trace(age, bio, screenName) 
        await db.updateProfile(userId, screenName, age, bio)
        res.json('Details updated.')
    } catch (error) {
        next(error)
    } 
}

module.exports = {
    updateProfile,
}