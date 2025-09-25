const prisma = require('./prisma');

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