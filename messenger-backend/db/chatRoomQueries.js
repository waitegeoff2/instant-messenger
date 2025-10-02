const prisma = require('./prisma');

async function getContacts(userId) {
    try {
        const contacts = await prisma.user.findUnique({
            where: {
                id: userId,
            },
            include: {
                contacts: true,
                contactof: true,
            }
        })
        return contacts;
    } catch(error) {
        console.error("Couldn't find friends: ", error);
    }
}

//get friend requests upon loading of page
async function getRequests(userId) {
    try {
        const sentRequests = await prisma.request.findMany({
            where: {
                requestfromId: userId,
            },
            include: {
                requestto: true,
            }
        })

        const receivedRequests = await prisma.request.findMany({
            where: {
                    requesttoId: userId,
            },
            include: {
                requestfrom: true,
            }
        })
        return { sentRequests, receivedRequests }

    } catch(error) {
        console.error("Couldn't find contact requests: ", error);
    }

    try {
        const sentRequests = await prisma.request.findMany({
            where: {
                OR: [
                {
                    requestfromId: userId,
                },
                {
                    requesttoId: userId,
                },
                // Add more conditions as needed
                ],
            },
            include: {
                requestfrom: true,
                requestto: true,
            }
        })
        return sentRequests;
    } catch(error) {
        console.error("Couldn't find contact requests: ", error);
    }
}

async function sendMessage(user1Id, user2Id, messageContent) {
    try {
        await prisma.message.create({
            data: {
              senderId: user1Id,
              receiverId: user2Id,
              content: messageContent,
            }
        })
    } catch(error) {
        console.error("Couldn't find contact requests: ", error);
    }
}

module.exports = {
    getContacts, 
    getRequests,
    sendMessage
}