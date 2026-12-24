import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date("2026-07-21T18:40:12+07:00"),
    },
    {
      url: absoluteUrl("/bang-gia"),
      lastModified: new Date("2026-08-11T08:19:48+07:00"),
    },
    {
      url: absoluteUrl("/chinh-sach-bao-mat"),
      lastModified: new Date("2026-12-18T05:12:30+07:00"),
    },
    {
      url: absoluteUrl("/phan-mem-cua-hang-kinh"),
      lastModified: new Date("2026-12-21T00:00:00+07:00"),
    },
    {
      url: absoluteUrl("/phan-mem-ban-hang-phong-kham"),
      lastModified: new Date("2026-12-21T00:00:00+07:00"),
    },
    {
      url: absoluteUrl("/kiem-soat-can-thi"),
      lastModified: new Date("2026-12-21T00:00:00+07:00"),
    },
    {
      url: absoluteUrl("/cong-cu-mien-phi"),
      lastModified: new Date("2026-12-21T00:00:00+07:00"),
    },
    {
      url: absoluteUrl("/gioi-thieu"),
      lastModified: new Date("2026-12-24T00:00:00+07:00"),
    },
    {
      url: absoluteUrl("/hoi-dap-bang-gia"),
      lastModified: new Date("2026-12-24T00:00:00+07:00"),
    },
  ];
}
