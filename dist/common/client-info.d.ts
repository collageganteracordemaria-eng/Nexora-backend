export interface ClientInfo {
    ip: string;
    userAgent: string;
    browser: string;
    os: string;
    device: string;
    deviceKey: string;
}
export declare function getClientInfo(req: any): ClientInfo;
