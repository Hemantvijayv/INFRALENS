const ImageKit = require("imagekit");

// ImageKit Instance creation block mapping environment keys
const ImageKitClient = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,   // .env se accurate variable matching
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // Private signature verification key
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT // Endpoint cluster node url
});

async function uploadFile(fileBufferBase64) {
    try {
        const result = await ImageKitClient.upload({
            file: fileBufferBase64, // Base64 buffer format string pattern from multer
            fileName: "project_" + Date.now() + ".png", // Unique file nomenclature tag extension
            folder: "/projecthub/uploads" // Organized structural cloud backup target folder
        });
        return result;
    } catch (error) {
        console.error("Cloud Storage Image Upload Failure:", error);
        throw new Error("Cloud par image upload successfully terminate nahi ho payi!");
    }
}

module.exports = { uploadFile };