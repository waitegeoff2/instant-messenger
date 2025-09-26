//add a contact (test1 and test2 and test them)

const prisma = require('./prisma');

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

main()
