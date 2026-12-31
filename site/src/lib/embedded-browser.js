// Keep this function self-contained. Astro also inlines it before first paint.
export function embeddedBrowser(userAgent) {
  if (/MicroMessenger/i.test(userAgent)) return "微信";
  if (/QQ\//i.test(userAgent)) return "QQ";
  if (/(?:^|[\s;(])TIM\/\d/i.test(userAgent)) return "TIM";
  if (/Qzone\//i.test(userAgent)) return "QQ 空间";
  if (/MQQBrowser/i.test(userAgent)) return "QQ 浏览器";
  return "";
}
