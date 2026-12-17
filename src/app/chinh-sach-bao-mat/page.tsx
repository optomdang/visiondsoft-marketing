import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_LINKS } from "@/content/contact";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư",
  description:
    "Chính sách quyền riêng tư của VisionD Soft: dữ liệu chúng tôi thu thập, cách sử dụng, bảo vệ và quyền của bạn.",
  alternates: { canonical: "/chinh-sach-bao-mat" },
};

const UPDATED = "18/12/2026";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-24">
      <h2 className="text-xl font-bold text-slate-800">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
        Chính sách quyền riêng tư
      </h1>
      <p className="mt-3 text-sm text-slate-500">Cập nhật lần cuối: {UPDATED}</p>

      <p className="mt-6 text-[15px] leading-relaxed text-slate-600">
        VisionD Soft (&quot;chúng tôi&quot;) tôn trọng quyền riêng tư của bạn. Chính sách này giải thích dữ liệu nào
        chúng tôi thu thập khi bạn sử dụng website <strong>visiondsoft.com</strong>, phần mềm VisionD Soft và các
        công cụ đăng nội dung lên mạng xã hội do chúng tôi vận hành, cũng như cách chúng tôi sử dụng và bảo vệ dữ
        liệu đó.
      </p>

      <Section id="thu-thap" title="1. Dữ liệu chúng tôi thu thập">
        <p>
          <strong>Khi bạn dùng website:</strong> website không yêu cầu tạo tài khoản. Biểu mẫu đăng ký dùng thử chỉ
          soạn sẵn tin nhắn (tên cơ sở, họ tên, số điện thoại) và mở Zalo để bạn tự gửi cho chúng tôi; website không
          lưu các thông tin này trên máy chủ. Nhà cung cấp hạ tầng lưu trữ website có thể ghi nhật ký kỹ thuật cơ bản
          (địa chỉ IP, loại trình duyệt, thời gian truy cập) để vận hành và bảo mật dịch vụ.
        </p>
        <p>
          <strong>Khi bạn liên hệ với chúng tôi</strong> qua Zalo, điện thoại hoặc email: chúng tôi nhận được những
          thông tin bạn chủ động cung cấp (họ tên, số điện thoại, tên cơ sở, nội dung trao đổi).
        </p>
        <p>
          <strong>Khi bạn sử dụng phần mềm VisionD Soft:</strong> dữ liệu do cơ sở của bạn nhập vào phần mềm (thông
          tin khách hàng, hồ sơ khám, lịch hẹn…) thuộc quyền sở hữu của cơ sở đó. Chúng tôi chỉ xử lý dữ liệu này
          để cung cấp, duy trì và hỗ trợ dịch vụ theo thỏa thuận với cơ sở.
        </p>
      </Section>

      <Section id="su-dung" title="2. Mục đích sử dụng">
        <ul className="list-disc space-y-2 pl-5">
          <li>Trả lời yêu cầu tư vấn, đăng ký dùng thử và hỗ trợ khách hàng.</li>
          <li>Cung cấp, vận hành, bảo trì và cải thiện phần mềm, website.</li>
          <li>Bảo đảm an toàn, phòng chống gian lận và tuân thủ quy định pháp luật.</li>
        </ul>
        <p>Chúng tôi không bán dữ liệu cá nhân và không dùng dữ liệu của bạn cho quảng cáo của bên thứ ba.</p>
      </Section>

      <Section id="mang-xa-hoi" title="3. Công cụ đăng nội dung lên YouTube và Facebook">
        <p>
          Chúng tôi sử dụng một ứng dụng nội bộ (&quot;Hermes YouTube&quot;, cùng các ứng dụng Meta do chúng tôi quản lý)
          để đăng video và bài viết do chính chúng tôi sản xuất lên các kênh YouTube và Fanpage Facebook mà chúng tôi
          sở hữu hoặc được chủ sở hữu ủy quyền quản lý. Ứng dụng này không dành cho người dùng bên ngoài.
        </p>
        <p>
          <strong>Dữ liệu Google/YouTube được truy cập:</strong> quyền tải video lên kênh (youtube.upload) và quyền đọc
          thông tin cơ bản của kênh như tên và mã kênh (youtube.readonly). Dữ liệu này chỉ được dùng để tải video lên
          đúng kênh và xác nhận kênh đã kết nối; không được chia sẻ, bán hay dùng cho mục đích khác. Mã xác thực được
          lưu cục bộ, có giới hạn quyền truy cập, trên thiết bị của chúng tôi.
        </p>
        <p>
          Việc sử dụng và chuyển giao thông tin nhận được từ Google API tuân thủ{" "}
          <a
            className="text-brand-700 underline"
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chính sách dữ liệu người dùng của Google API Services
          </a>
          , bao gồm các yêu cầu Sử dụng có giới hạn (Limited Use). Khi dùng tính năng YouTube, bạn đồng thời chịu sự
          điều chỉnh của{" "}
          <a className="text-brand-700 underline" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">
            Điều khoản dịch vụ YouTube
          </a>{" "}
          và{" "}
          <a className="text-brand-700 underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Chính sách quyền riêng tư của Google
          </a>
          . Bạn có thể thu hồi quyền truy cập bất cứ lúc nào tại{" "}
          <a
            className="text-brand-700 underline"
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
          >
            trang quyền của Tài khoản Google
          </a>
          .
        </p>
        <p>
          Với Facebook, chúng tôi chỉ dùng quyền quản lý và đăng bài trên Fanpage (pages_manage_posts,
          pages_read_engagement, pages_show_list) để đăng nội dung lên các Fanpage được quản lý. Quyền này có thể thu
          hồi trong phần cài đặt Doanh nghiệp/Ứng dụng của Facebook.
        </p>
      </Section>

      <Section id="chia-se" title="4. Chia sẻ dữ liệu">
        <p>Chúng tôi chỉ chia sẻ dữ liệu trong các trường hợp:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Với nhà cung cấp hạ tầng (lưu trữ, máy chủ) cần thiết để vận hành dịch vụ, theo nghĩa vụ bảo mật.</li>
          <li>Với nền tảng mạng xã hội (YouTube, Facebook) khi đăng nội dung theo yêu cầu của chủ kênh/Fanpage.</li>
          <li>Khi pháp luật hoặc cơ quan nhà nước có thẩm quyền yêu cầu.</li>
        </ul>
      </Section>

      <Section id="bao-ve" title="5. Lưu trữ và bảo vệ dữ liệu">
        <p>
          Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức hợp lý để bảo vệ dữ liệu khỏi truy cập, thay đổi hoặc
          tiết lộ trái phép, và chỉ lưu trữ dữ liệu trong thời gian cần thiết cho các mục đích nêu trên hoặc theo
          quy định pháp luật. Không có phương thức truyền tải hay lưu trữ nào an toàn tuyệt đối; nếu xảy ra sự cố,
          chúng tôi sẽ thông báo cho bên liên quan theo quy định.
        </p>
      </Section>

      <Section id="quyen" title="6. Quyền của bạn">
        <p>
          Theo quy định pháp luật Việt Nam về bảo vệ dữ liệu cá nhân, bạn có quyền được biết, truy cập, chỉnh sửa,
          yêu cầu xóa, hạn chế xử lý hoặc rút lại sự đồng ý đối với dữ liệu cá nhân của mình. Hãy liên hệ chúng tôi
          theo thông tin bên dưới; chúng tôi sẽ phản hồi trong thời gian hợp lý.
        </p>
      </Section>

      <Section id="tre-em" title="7. Trẻ em">
        <p>Dịch vụ của chúng tôi dành cho các cơ sở kinh doanh, không hướng tới trẻ em dưới 16 tuổi.</p>
      </Section>

      <Section id="thay-doi" title="8. Thay đổi chính sách">
        <p>
          Chúng tôi có thể cập nhật chính sách này. Phiên bản mới sẽ được đăng tại trang này kèm ngày cập nhật.
        </p>
      </Section>

      <Section id="lien-he" title="9. Liên hệ">
        <p>
          VisionD Soft — Email:{" "}
          <a className="text-brand-700 underline" href="mailto:hello@visiondsoft.com">
            hello@visiondsoft.com
          </a>{" "}
          — Điện thoại/Zalo: {CONTACT_LINKS.phone}
        </p>
      </Section>

      <p className="mt-12 text-sm">
        <Link href="/" className="text-brand-700 underline">
          ← Về trang chủ
        </Link>
      </p>
    </div>
  );
}
