import { UAParser } from "ua-parser-js";

export const getDeviceInfo = () => {
  const parser = new UAParser();

  const browser = parser.getBrowser();
  const os = parser.getOS();
  const device = parser.getDevice();

  return {
    browser: browser.name ?? "Unknown",
    browserVersion: browser.version ?? "Unknown",
    os: os.name ?? "Unknown",
    osVersion: os.version ?? "Unknown",
    deviceType: device.type ?? "desktop",
    deviceVendor: device.vendor ?? null,
    deviceModel: device.model ?? null,
  };
};