import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const SALT_LENGTH = 64;
const TAG_LENGTH = 16;
const KEY_LENGTH = 32;

export const encryptionUtils = {
  generateKey() {
    return crypto.randomBytes(KEY_LENGTH).toString('hex');
  },

  encrypt(text, key) {
    const iv = crypto.randomBytes(IV_LENGTH);
    const salt = crypto.randomBytes(SALT_LENGTH);
    
    const derivedKey = crypto.pbkdf2Sync(
      Buffer.from(key, 'hex'),
      salt,
      100000,
      KEY_LENGTH,
      'sha512'
    );

    const cipher = crypto.createCipheriv(ALGORITHM, derivedKey, iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const tag = cipher.getAuthTag();

    return {
      iv: iv.toString('hex'),
      salt: salt.toString('hex'),
      tag: tag.toString('hex'),
      encrypted
    };
  },

  decrypt(encryptedData, key) {
    const { iv, salt, tag, encrypted } = encryptedData;
    
    const derivedKey = crypto.pbkdf2Sync(
      Buffer.from(key, 'hex'),
      Buffer.from(salt, 'hex'),
      100000,
      KEY_LENGTH,
      'sha512'
    );

    const decipher = crypto.createDecipheriv(
      ALGORITHM,
      derivedKey,
      Buffer.from(iv, 'hex')
    );
    
    decipher.setAuthTag(Buffer.from(tag, 'hex'));
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
};
