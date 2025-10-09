const prisma = require('./prisma');

async function getUserDetails(userId) {
    try {
        const userDetails = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        })
        return userDetails;
    } catch(error) {
        console.error("Couldn't find friends: ", error);
    }
}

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

    //delete this part, unnecessary
    // try {
    //     const sentRequests = await prisma.request.findMany({
    //         where: {
    //             OR: [
    //             {
    //                 requestfromId: userId,
    //             },
    //             {
    //                 requesttoId: userId,
    //             },
    //             // Add more conditions as needed
    //             ],
    //         },
    //         include: {
    //             requestfrom: true,
    //             requestto: true,
    //         }
    //     })
    //     return sentRequests;
    // } catch(error) {
    //     console.error("Couldn't find contact requests: ", error);
    // }
}

//get message history and details about the friend you are sending to
async function getContactMessages(user1Id, contactId) {
    console.trace(user1Id)
    const user2Id = parseInt(contactId)
    console.trace(user2Id)
    try {
        const friendDetails = await prisma.user.findUnique({
            omit: {
                password: true,
            },
            where: {
                id: user2Id,
            }
        })

        const messageHistory = await prisma.message.findMany({
            where: {
                OR: [
                {
                    AND: [
                    {
                        senderId: user2Id,
                    },
                    {
                        receiverId: user1Id, 
                    },
                ],
                },
                {
                    AND: [
                    {
                        senderId: user1Id,
                    },
                    {
                        receiverId: user2Id, 
                    },
                ],
                },
                ],
            },
            orderBy: {
                sendTime: 'asc',
            }
        })

        return { friendDetails, messageHistory }

    } catch(error) {
        console.error("Couldn't find contact requests: ", error);
    }
}

//add sent message to db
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
    getUserDetails,
    getContacts, 
    getRequests,
    getContactMessages,
    sendMessage
}