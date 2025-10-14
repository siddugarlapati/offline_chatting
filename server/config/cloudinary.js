import { v2 as cloudinary } from 'cloudinary';

let isConfigured = false;

export const configureCloudinary = () => {
  if (isConfigured) return true;

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    console.warn('⚠️  Cloudinary not configured. Media uploads will be disabled.');
    return false;
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET
  });

  isConfigured = true;
  console.log('✅ Cloudinary configured');
  return true;
};

export const isCloudinaryConfigured = () => isConfigured;

export { cloudinary };
