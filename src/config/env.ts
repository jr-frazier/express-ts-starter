import dotenv from 'dotenv';

dotenv.config();

const requiredEnv = ['PORT', 'NODE_ENV'] as const;

requiredEnv.forEach((key) => {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
});

export const env = {
    port: Number(process.env.PORT),
    nodeEnv: process.env.NODE_ENV as 'development' | 'production' | 'test'
};
