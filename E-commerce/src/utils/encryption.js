import crypto from "crypto";
import config from "../config/env.js";

const ALGORITHM = "aes-256-gcm";
const KEY = Buffer.from(config.encryption_key, "hex");

// Encrypt
function encrypt(text) {
    const iv = crypto.randomBytes(12);

    const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);

    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");

    const authTag = cipher.getAuthTag();

    return Buffer.from(
        JSON.stringify({
            iv: iv.toString("hex"),
            data: encrypted,
            authTag: authTag.toString("hex")
        })
    ).toString("base64url");
}

// Decrypt
function decrypt(encryptedText) {
    const encryptedData = JSON.parse(
        Buffer.from(encryptedText, "base64url").toString("utf8")
    );

    const decipher = crypto.createDecipheriv(
        ALGORITHM,
        KEY,
        Buffer.from(encryptedData.iv, "hex")
    );

    decipher.setAuthTag(Buffer.from(encryptedData.authTag, "hex"));

    let decrypted = decipher.update(encryptedData.data, "hex", "utf8");
    decrypted += decipher.final("utf8");

    return decrypted;
}

export { encrypt, decrypt };