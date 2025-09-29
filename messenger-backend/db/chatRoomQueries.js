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
        console.error("Couldn't find blog posts: ", error);
    }
}

module.exports = {
    getContacts, 
}