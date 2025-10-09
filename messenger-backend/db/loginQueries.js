const prisma = require('./prisma');

//register a user
async function addUser(fullName, userName, password) {
    await prisma.user.create({
        data: {
            name: fullName,
            username: userName,
            password: password
        }
    })
}

module.exports = {
    addUser,
}