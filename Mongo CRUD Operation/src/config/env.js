import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const config = {
    debug: process.env.DEBUG === 'true',
    port: process.env.PORT || 5000,
    mongoUri: process.env.MONGODB_URI
};

export default config;