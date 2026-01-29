import crypto from 'crypto';

export const shortId = (): string => {
    return crypto.randomBytes(4).toString('hex');
}