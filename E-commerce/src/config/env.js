import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const config = {
    debug: process.env.DEBUG === '1',
    port: process.env.PORT || 5000,
    mongoUri: process.env.MONGODB_URI,
    pepper: process.env.PEPPER,
    jwt_access_secret: process.env.JWT_ACCESS_SECRET,
    jwt_refresh_secret: process.env.JWT_REFRESH_SECRET,
    jwt_access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN,
    jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN,
    encryption_key:process.env.ENCRYPTION_KEY
};

export default config;
