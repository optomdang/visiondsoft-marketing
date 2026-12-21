export const SITE_URL = "https://www.visiondsoft.com";
export const SITE_NAME = "VisionD Soft";
export const SITE_LOGO_PATH = "/features/visiond-logo.png";
export const SITE_EMAIL = "hello@visiondsoft.com";

export const HOME_TITLE =
  "Phần mềm quản lý phòng khám mắt & cửa hàng kính | VisionD";
export const HOME_DESCRIPTION =
  "Phần mềm quản lý phòng khám mắt, theo dõi bệnh nhân, KSCT, kho tròng ma trận, sổ quỹ. Miễn phí năm đầu gói Ultra (phòng khám) và Pro+ (cửa hàng kính).";
export const SITE_DESCRIPTION =
  "Hệ thống quản lý phòng khám và cửa hàng kính mắt: khách hàng, đặt lịch, bán hàng, kho và kiểm soát cận thị (KSCT). Giá công khai, kích hoạt tự động.";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "VisionD Soft — phần mềm quản lý phòng khám và cửa hàng kính mắt",
} as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
