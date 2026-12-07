import config from "../config/env.js";
import bcrypt from "bcrypt";
import { UAParser } from "ua-parser-js";


function debug() {
    if (config.debug) console.log(...arguments)
}

function convertToMilliseconds(time) {
    const value = parseInt(time);
    const unit = time.slice(-1);

    const units = {
        s: 1000,
        m: 60 * 1000,
        h: 60 * 60 * 1000,
        d: 24 * 60 * 60 * 1000
    };
    
    return value * units[unit];
}
function getRequestInfo(req) {
    const userAgentString = req.headers["user-agent"] || "";

    const parser = new UAParser(userAgentString);
    const userAgent = parser.getResult();

    return {
        ipAddress: req.ip,
        userAgent: userAgentString || null,
        device: userAgent.device.type || "Desktop",
        browser: userAgent.browser.name || null,
        os: userAgent.os.name || null
    };
}

async function hashPassword(password) {
    const combinedPassword = password + config.pepper;

    return bcrypt.hash(combinedPassword, 10);
}

async function comparePassword(password, hashedPassword) {
    const combinedPassword = password + config.pepper;

    return bcrypt.compare(combinedPassword, hashedPassword);
}

function createError(errorMessage) {
    const error = new Error(errorMessage.message);
    error.statusCode = errorMessage.statusCode;
    error.type = errorMessage.type;

    return error;
}

export default {
    debug,
    convertToMilliseconds,
    getRequestInfo,
    hashPassword,
    comparePassword,
    createError
};
