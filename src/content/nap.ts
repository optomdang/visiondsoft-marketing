/** NAP dùng chung. Đổi số điện thoại chỉ tại đây. */
export const NAP = {
  name: "VisionD Soft",
  streetAddress: "458 Minh Khai",
  addressLocality: "Phường Vĩnh Tuy",
  addressRegion: "Hà Nội",
  addressCountry: "VN",
  addressDisplay: "458 Minh Khai, Phường Vĩnh Tuy, Hà Nội",
  phone: "0339759992",
  youtube: "https://www.youtube.com/@VisionDSoft",
} as const;

export const NAP_ZALO_URL = `https://zalo.me/${NAP.phone}`;
