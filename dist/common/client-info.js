"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClientInfo = getClientInfo;
const crypto_1 = require("crypto");
function getClientInfo(req) {
    const forwarded = String(req?.headers?.["x-forwarded-for"] || "").split(",")[0].trim();
    const ip = (forwarded || req?.ip || req?.socket?.remoteAddress || "desconocida").replace(/^::ffff:/, "");
    const userAgent = String(req?.headers?.["user-agent"] || "").slice(0, 300);
    const browser = /Edg\//.test(userAgent) ? "Edge" :
        /OPR\/|Opera/.test(userAgent) ? "Opera" :
            /Firefox\//.test(userAgent) ? "Firefox" :
                /Chrome\//.test(userAgent) ? "Chrome" :
                    /Safari\//.test(userAgent) ? "Safari" : "Navegador desconocido";
    const os = /Windows/.test(userAgent) ? "Windows" :
        /Android/.test(userAgent) ? "Android" :
            /iPhone|iPad|iOS/.test(userAgent) ? "iOS" :
                /Mac OS X|Macintosh/.test(userAgent) ? "macOS" :
                    /Linux/.test(userAgent) ? "Linux" : "sistema desconocido";
    return {
        ip,
        userAgent,
        browser,
        os,
        device: `${browser} · ${os}`,
        deviceKey: (0, crypto_1.createHash)("sha256").update(`${browser}|${os}`).digest("hex").slice(0, 24),
    };
}
//# sourceMappingURL=client-info.js.map