export const PRIVACY_UPDATED = "18/12/2026";
export const PRIVACY_UPDATED_ISO = "2026-12-18";

export type PrivacyLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type PrivacyInline = string | { strong: string } | { link: PrivacyLink };

export type PrivacyBlock =
  | { type: "p"; content: PrivacyInline[] }
  | { type: "ul"; items: string[] };

export type PrivacySection = {
  id: string;
  title: string;
  blocks: PrivacyBlock[];
};

export const PRIVACY_INTRO: PrivacyInline[] = [
  'VisionD Soft ("chúng tôi") tôn trọng quyền riêng tư của bạn. Chính sách này giải thích dữ liệu nào chúng tôi thu thập khi bạn sử dụng website ',
  { strong: "visiondsoft.com" },
  ", phần mềm VisionD Soft và các công cụ đăng nội dung lên mạng xã hội do chúng tôi vận hành, cũng như cách chúng tôi sử dụng và bảo vệ dữ liệu đó.",
];

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: "thu-thap",
    title: "1. Dữ liệu chúng tôi thu thập",
    blocks: [
      {
        type: "p",
        content: [
          { strong: "Khi bạn dùng website:" },
          " website không yêu cầu tạo tài khoản. Biểu mẫu đăng ký dùng thử chỉ soạn sẵn tin nhắn (tên cơ sở, họ tên, số điện thoại) và mở Zalo để bạn tự gửi cho chúng tôi; website không lưu các thông tin này trên máy chủ. Nhà cung cấp hạ tầng lưu trữ website có thể ghi nhật ký kỹ thuật cơ bản (địa chỉ IP, loại trình duyệt, thời gian truy cập) để vận hành và bảo mật dịch vụ.",
        ],
      },
      {
        type: "p",
        content: [
          { strong: "Khi bạn liên hệ với chúng tôi" },
          " qua Zalo, điện thoại hoặc email: chúng tôi nhận được những thông tin bạn chủ động cung cấp (họ tên, số điện thoại, tên cơ sở, nội dung trao đổi).",
        ],
      },
      {
        type: "p",
        content: [
          { strong: "Khi bạn sử dụng phần mềm VisionD Soft:" },
          " dữ liệu do cơ sở của bạn nhập vào phần mềm (thông tin khách hàng, hồ sơ khám, lịch hẹn…) thuộc quyền sở hữu của cơ sở đó. Chúng tôi chỉ xử lý dữ liệu này để cung cấp, duy trì và hỗ trợ dịch vụ theo thỏa thuận với cơ sở.",
        ],
      },
    ],
  },
  {
    id: "su-dung",
    title: "2. Mục đích sử dụng",
    blocks: [
      {
        type: "ul",
        items: [
          "Trả lời yêu cầu tư vấn, đăng ký dùng thử và hỗ trợ khách hàng.",
          "Cung cấp, vận hành, bảo trì và cải thiện phần mềm, website.",
          "Bảo đảm an toàn, phòng chống gian lận và tuân thủ quy định pháp luật.",
        ],
      },
      {
        type: "p",
        content: [
          "Chúng tôi không bán dữ liệu cá nhân và không dùng dữ liệu của bạn cho quảng cáo của bên thứ ba.",
        ],
      },
    ],
  },
  {
    id: "mang-xa-hoi",
    title: "3. Công cụ đăng nội dung lên YouTube và Facebook",
    blocks: [
      {
        type: "p",
        content: [
          'Chúng tôi sử dụng một ứng dụng nội bộ ("Hermes YouTube", cùng các ứng dụng Meta do chúng tôi quản lý) để đăng video và bài viết do chính chúng tôi sản xuất lên các kênh YouTube và Fanpage Facebook mà chúng tôi sở hữu hoặc được chủ sở hữu ủy quyền quản lý. Ứng dụng này không dành cho người dùng bên ngoài.',
        ],
      },
      {
        type: "p",
        content: [
          { strong: "Dữ liệu Google/YouTube được truy cập:" },
          " quyền tải video lên kênh (youtube.upload) và quyền đọc thông tin cơ bản của kênh như tên và mã kênh (youtube.readonly). Dữ liệu này chỉ được dùng để tải video lên đúng kênh và xác nhận kênh đã kết nối; không được chia sẻ, bán hay dùng cho mục đích khác. Mã xác thực được lưu cục bộ, có giới hạn quyền truy cập, trên thiết bị của chúng tôi.",
        ],
      },
      {
        type: "p",
        content: [
          "Việc sử dụng và chuyển giao thông tin nhận được từ Google API tuân thủ ",
          {
            link: {
              href: "https://developers.google.com/terms/api-services-user-data-policy",
              label: "Chính sách dữ liệu người dùng của Google API Services",
              external: true,
            },
          },
          ", bao gồm các yêu cầu Sử dụng có giới hạn (Limited Use). Khi dùng tính năng YouTube, bạn đồng thời chịu sự điều chỉnh của ",
          {
            link: {
              href: "https://www.youtube.com/t/terms",
              label: "Điều khoản dịch vụ YouTube",
              external: true,
            },
          },
          " và ",
          {
            link: {
              href: "https://policies.google.com/privacy",
              label: "Chính sách quyền riêng tư của Google",
              external: true,
            },
          },
          ". Bạn có thể thu hồi quyền truy cập bất cứ lúc nào tại ",
          {
            link: {
              href: "https://myaccount.google.com/permissions",
              label: "trang quyền của Tài khoản Google",
              external: true,
            },
          },
          ".",
        ],
      },
      {
        type: "p",
        content: [
          "Với Facebook, chúng tôi chỉ dùng quyền quản lý và đăng bài trên Fanpage (pages_manage_posts, pages_read_engagement, pages_show_list) để đăng nội dung lên các Fanpage được quản lý. Quyền này có thể thu hồi trong phần cài đặt Doanh nghiệp/Ứng dụng của Facebook.",
        ],
      },
    ],
  },
  {
    id: "chia-se",
    title: "4. Chia sẻ dữ liệu",
    blocks: [
      {
        type: "p",
        content: ["Chúng tôi chỉ chia sẻ dữ liệu trong các trường hợp:"],
      },
      {
        type: "ul",
        items: [
          "Với nhà cung cấp hạ tầng (lưu trữ, máy chủ) cần thiết để vận hành dịch vụ, theo nghĩa vụ bảo mật.",
          "Với nền tảng mạng xã hội (YouTube, Facebook) khi đăng nội dung theo yêu cầu của chủ kênh/Fanpage.",
          "Khi pháp luật hoặc cơ quan nhà nước có thẩm quyền yêu cầu.",
        ],
      },
    ],
  },
  {
    id: "bao-ve",
    title: "5. Lưu trữ và bảo vệ dữ liệu",
    blocks: [
      {
        type: "p",
        content: [
          "Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức hợp lý để bảo vệ dữ liệu khỏi truy cập, thay đổi hoặc tiết lộ trái phép, và chỉ lưu trữ dữ liệu trong thời gian cần thiết cho các mục đích nêu trên hoặc theo quy định pháp luật. Không có phương thức truyền tải hay lưu trữ nào an toàn tuyệt đối; nếu xảy ra sự cố, chúng tôi sẽ thông báo cho bên liên quan theo quy định.",
        ],
      },
    ],
  },
  {
    id: "quyen",
    title: "6. Quyền của bạn",
    blocks: [
      {
        type: "p",
        content: [
          "Theo quy định pháp luật Việt Nam về bảo vệ dữ liệu cá nhân, bạn có quyền được biết, truy cập, chỉnh sửa, yêu cầu xóa, hạn chế xử lý hoặc rút lại sự đồng ý đối với dữ liệu cá nhân của mình. Hãy liên hệ chúng tôi theo thông tin bên dưới; chúng tôi sẽ phản hồi trong thời gian hợp lý.",
        ],
      },
    ],
  },
  {
    id: "tre-em",
    title: "7. Trẻ em",
    blocks: [
      {
        type: "p",
        content: [
          "Dịch vụ của chúng tôi dành cho các cơ sở kinh doanh, không hướng tới trẻ em dưới 16 tuổi.",
        ],
      },
    ],
  },
  {
    id: "thay-doi",
    title: "8. Thay đổi chính sách",
    blocks: [
      {
        type: "p",
        content: [
          "Chúng tôi có thể cập nhật chính sách này. Phiên bản mới sẽ được đăng tại trang này kèm ngày cập nhật.",
        ],
      },
    ],
  },
  {
    id: "lien-he",
    title: "9. Liên hệ",
    blocks: [
      {
        type: "p",
        content: [
          "VisionD Soft — Email: ",
          { link: { href: "mailto:hello@visiondsoft.com", label: "hello@visiondsoft.com" } },
          " — Điện thoại/Zalo: ",
        ],
      },
    ],
  },
];
