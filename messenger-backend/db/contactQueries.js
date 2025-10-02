const prisma = require('./prisma');

async function findUserByEmail(userEmail) {
    try {
        const user2Id = await prisma.user.findUnique({
            where: {
                username: userEmail,
            },
            select: {
                id: true,
            }
        })
            
            return user2Id.id;
    } catch (error) {
        console.error("Couldn't find user:", error);
    }
}

async function sendRequest(senderId, receiverId) {
    try {
        await prisma.request.create({
            data: {
                requestfromId: senderId,
                requesttoId: receiverId,
            }
        }) 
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
        console.error("Couldn't add contact: ", error);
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
        console.error("Couldn't add contact: ", error);
    }

    //DELETE FROM EACH USER'S REQUESTS
    try {
        await prisma.request.delete({
            // where: {
            //     id: user2Id,
            // },
            // data: {
            //     contacts: {
            //         connect: {
            //             id: user1Id,
            //         }
            //     }
            // }
        })
    } catch(error) {
        console.error("Couldn't add contact: ", error);
    }
}

module.exports = {
    addContact,
    findUserByEmail,
    sendRequest,
}