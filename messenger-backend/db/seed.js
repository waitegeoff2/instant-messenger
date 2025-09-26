//add a contact (test1 and test2 and test them)

const prisma = require('./prisma');

//1 and 2 are now each other's contacts
async function main() {

    await prisma.contact.create({
        data: {
          id: 1,
          contactId: 2,
        },
    });

    await prisma.contact.create({
        data: {
          id: 2,
          contactId: 1,
        },
    });
}


