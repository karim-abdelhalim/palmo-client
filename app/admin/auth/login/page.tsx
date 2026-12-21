import LoginForm from "../../../../features/auth/forms/login-form";
import { getDeviceInfo } from "@/lib/ua-parser";

export default function LoginPage() {
  const { browser, os, deviceType } = getDeviceInfo();

  return <LoginForm data={{ browser, os, deviceType }} />
}