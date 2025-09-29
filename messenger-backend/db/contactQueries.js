const prisma = require('./prisma');

async function findUserByEmail(userEmail) {
    try {
        const user2Id = await prisma.user.findUnique({
            where: {
                email: user2email,
            },
            select: {
                id: true,
            }
        })

        if (user) {
            return user2Id;
        } else {
            return null; // User not found
        }
        } catch (error) {
            console.error("Couldn't find user:", error);
        }
}

async function addContact(user1Id, user2Id) {
    try {
        await prisma.user.update({
            where: {
                id: user1Id,
            },
            data: {
                contacts: {
                    connect: {
                        id: user2Id,
                    }
                }
            }
        })
    } catch(error) {
        console.error("Couldn't find blog posts: ", error);
    }

    //connect user2 to user1 also
    try {
        await prisma.user.update({
            where: {
                id: user2Id,
            },
            data: {
                contacts: {
                    connect: {
                        id: user1Id,
                    }
                }
            }
        })
    } catch(error) {
        console.error("Couldn't find blog posts: ", error);
    }
}

module.exports = {
    addContact,
    findUserByEmail,
}