const prisma = require('./prisma');

//for uploading profile pic
async function uploadFile(userId, filePath) {
    try {
        await prisma.user.update({
            where: {
                id: userId,
            },
            data: {
                profilepic: filePath,
            }
        })
    } catch (error) {
        console.error("Couldn't update bio:", error);
    }
}

module.exports = {
    uploadFile,
}