const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const { S3Client, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const multerS3 = require('multer-s3');
const multer = require('multer');

/**
 * ==========================================================
 * CLOUD MEDIA PIPELINE: Cloudinary & AWS S3 Architecture
 * ==========================================================
 */

// 1. Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    cloud_api: process.env.CLOUD_API_KEY,
    cloud_secret: process.env.CLOUD_API_SECRET
});

const cloudinaryStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'wanderlust_dev',
        allowedformats: ['jpg', 'jpeg', 'png', 'webp']
    }
});

// 2. AWS S3 Configuration (@aws-sdk/client-s3)
const s3Client = new S3Client({
    region: process.env.AWS_REGION || 'us-east-1',
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
    }
});

const s3Storage = multerS3({
    s3: s3Client,
    bucket: process.env.AWS_BUCKET_NAME || 'wanderlust-vacation-assets',
    contentType: multerS3.AUTO_CONTENT_TYPE,
    metadata: function (req, file, cb) {
        cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const cleanName = file.originalname.replace(/\s+/g, '-').toLowerCase();
        cb(null, `wanderlust/listings/${uniqueSuffix}-${cleanName}`);
    }
});

// 3. Determine Active Cloud Media Pipeline
const providerEnv = (process.env.STORAGE_PROVIDER || '').toLowerCase();
let activeStorage = cloudinaryStorage;
let activeStorageProvider = 'cloudinary';

if (providerEnv === 's3' || providerEnv === 'aws') {
    activeStorage = s3Storage;
    activeStorageProvider = 's3';
} else if (process.env.CLOUD_NAME && process.env.CLOUD_API_KEY) {
    activeStorage = cloudinaryStorage;
    activeStorageProvider = 'cloudinary';
} else if (process.env.AWS_BUCKET_NAME && process.env.AWS_ACCESS_KEY_ID) {
    activeStorage = s3Storage;
    activeStorageProvider = 's3';
} else {
    activeStorage = cloudinaryStorage;
    activeStorageProvider = 'cloudinary';
}

/**
 * Cloud media deletion helper across S3 and Cloudinary pipelines
 * @param {string} fileKey - Filename or S3 key
 * @param {string} [provider] - 's3' or 'cloudinary'
 */
async function deleteFromCloud(fileKey, provider = activeStorageProvider) {
    if (!fileKey) return;
    try {
        if (provider === 's3') {
            const command = new DeleteObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME || 'wanderlust-vacation-assets',
                Key: fileKey
            });
            await s3Client.send(command);
            console.log(`[AWS S3] Deleted object: ${fileKey}`);
        } else {
            await cloudinary.uploader.destroy(fileKey);
            console.log(`[Cloudinary] Deleted asset: ${fileKey}`);
        }
    } catch (err) {
        console.error(`Error deleting ${fileKey} from ${provider}:`, err.message);
    }
}

module.exports = {
    cloudinary,
    s3Client,
    storage: activeStorage,
    cloudinaryStorage,
    s3Storage,
    activeStorageProvider,
    deleteFromCloud
};