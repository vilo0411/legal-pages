// Sinh trang Privacy Policy / Terms of Service / Data Deletion cho từng brand trong brands.json.
// Dùng: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const { updated, brands } = JSON.parse(readFileSync(join(root, "brands.json"), "utf8"));

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const PLATFORMS = "Facebook, Instagram, Threads, YouTube, TikTok";

function layout(b, title, body) {
  const base = b.slug ? "../" : "";
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ${esc(b.name)}</title>
<link rel="stylesheet" href="${base}style.css">
</head>
<body>
<main>
<nav><a href="privacy-policy.html">Privacy Policy</a> · <a href="terms-of-service.html">Terms of Service</a> · <a href="data-deletion.html">Data Deletion</a></nav>
<h1>${esc(title)}</h1>
<p class="meta">${esc(b.name)} · Cập nhật / Last updated: ${esc(updated)}</p>
${body}
<footer>${contact(b)}</footer>
</main>
</body>
</html>
`;
}

function contact(b) {
  const lines = [`<strong>${esc(b.name)}</strong>`, `Email: <a href="mailto:${esc(b.email)}">${esc(b.email)}</a>`];
  if (b.address) lines.push(`Địa chỉ / Address: ${esc(b.address)}`);
  if (b.website) lines.push(`Website: <a href="${esc(b.website)}">${esc(b.website)}</a>`);
  return lines.join("<br>");
}

const privacy = (b) => layout(b, "Chính sách quyền riêng tư / Privacy Policy", `
<section lang="vi">
<h2>Tiếng Việt</h2>
<p>${esc(b.name)} ("chúng tôi") là ứng dụng/công cụ dùng để quản lý và đăng nội dung lên các tài khoản mạng xã hội mà chính chủ sở hữu tài khoản cấp quyền (${PLATFORMS}). Chính sách này giải thích dữ liệu nào được xử lý và cách chúng tôi bảo vệ dữ liệu đó.</p>
<h3>1. Dữ liệu chúng tôi thu thập</h3>
<ul>
<li>Mã truy cập (access token) và ID của Trang, tài khoản Instagram, Threads, kênh YouTube… mà bạn chủ động cấp quyền qua đăng nhập chính thức của nền tảng.</li>
<li>Thông tin hồ sơ cơ bản của tài khoản/Trang (tên, ID, ảnh đại diện).</li>
<li>Nội dung bạn yêu cầu đăng (văn bản, hình ảnh, video, liên kết) và kết quả đăng (ID bài viết, thời gian).</li>
<li>Số liệu thống kê công khai hoặc được cấp quyền của bài viết/Trang (lượt tiếp cận, tương tác) nếu bạn bật tính năng báo cáo.</li>
</ul>
<p>Chúng tôi không thu thập mật khẩu và không truy cập dữ liệu ngoài phạm vi quyền bạn đã cấp.</p>
<h3>2. Mục đích sử dụng</h3>
<p>Dữ liệu chỉ được dùng để: đăng và lên lịch nội dung theo yêu cầu của bạn, tránh đăng trùng, hiển thị báo cáo hiệu quả cho chính bạn.</p>
<h3>3. Chia sẻ dữ liệu</h3>
<p>Chúng tôi không bán, cho thuê hay chia sẻ dữ liệu cá nhân cho bên thứ ba. Dữ liệu chỉ được gửi tới API chính thức của nền tảng tương ứng (Meta, Google, TikTok) để thực hiện thao tác bạn yêu cầu.</p>
<h3>4. Lưu trữ và bảo mật</h3>
<p>Token và cấu hình được lưu trên máy chủ/máy tính do chủ sở hữu kiểm soát, không công khai. Dữ liệu được giữ đến khi bạn thu hồi quyền hoặc yêu cầu xóa.</p>
<h3>5. Quyền của bạn</h3>
<p>Bạn có thể thu hồi quyền bất cứ lúc nào trong phần cài đặt của nền tảng và yêu cầu xóa dữ liệu theo hướng dẫn tại <a href="data-deletion.html">trang Xóa dữ liệu</a>.</p>
<h3>6. Liên hệ</h3>
<p>Mọi câu hỏi về quyền riêng tư, vui lòng gửi email tới <a href="mailto:${esc(b.email)}">${esc(b.email)}</a>.</p>
</section>
<section lang="en">
<h2>English</h2>
<p>${esc(b.name)} ("we") is an application/tool used to manage and publish content to social media accounts that their owners have authorized (${PLATFORMS}). This policy explains what data is processed and how it is protected.</p>
<h3>1. Data we collect</h3>
<ul>
<li>Access tokens and IDs of Pages, Instagram accounts, Threads profiles, YouTube channels, etc. that you explicitly authorize via the platform's official login.</li>
<li>Basic profile information of those accounts/Pages (name, ID, profile picture).</li>
<li>Content you ask us to publish (text, images, video, links) and the publishing result (post ID, time).</li>
<li>Public or authorized insights of posts/Pages (reach, engagement) if reporting is enabled.</li>
</ul>
<p>We never collect passwords and never access data beyond the permissions you grant.</p>
<h3>2. How we use data</h3>
<p>Data is used only to publish and schedule content at your request, prevent duplicate posts, and show performance reports to you.</p>
<h3>3. Sharing</h3>
<p>We do not sell, rent or share personal data with third parties. Data is sent only to the official APIs of the relevant platform (Meta, Google, TikTok) to perform the actions you request.</p>
<h3>4. Storage and security</h3>
<p>Tokens and configuration are stored on servers/computers controlled by the owner and are not public. Data is kept until you revoke access or request deletion.</p>
<h3>5. Your rights</h3>
<p>You may revoke access at any time in the platform's settings and request deletion as described on the <a href="data-deletion.html">Data Deletion page</a>.</p>
<h3>6. Contact</h3>
<p>For any privacy questions, email <a href="mailto:${esc(b.email)}">${esc(b.email)}</a>.</p>
</section>`);

const terms = (b) => layout(b, "Điều khoản dịch vụ / Terms of Service", `
<section lang="vi">
<h2>Tiếng Việt</h2>
<ol>
<li><strong>Phạm vi:</strong> ${esc(b.name)} cung cấp công cụ đăng và quản lý nội dung trên các tài khoản mạng xã hội bạn sở hữu hoặc được ủy quyền quản lý.</li>
<li><strong>Trách nhiệm nội dung:</strong> Bạn chịu trách nhiệm về nội dung được đăng và phải tuân thủ điều khoản, chính sách cộng đồng của từng nền tảng (${PLATFORMS}).</li>
<li><strong>Sử dụng hợp lệ:</strong> Không dùng công cụ để spam, giả mạo, vi phạm bản quyền hoặc bất kỳ hoạt động trái pháp luật nào.</li>
<li><strong>Tính sẵn sàng:</strong> Dịch vụ phụ thuộc vào API của bên thứ ba và được cung cấp "nguyên trạng", không bảo đảm hoạt động liên tục.</li>
<li><strong>Giới hạn trách nhiệm:</strong> Chúng tôi không chịu trách nhiệm cho thiệt hại gián tiếp phát sinh từ việc sử dụng hoặc gián đoạn dịch vụ, hay thay đổi chính sách của nền tảng.</li>
<li><strong>Chấm dứt:</strong> Bạn có thể ngừng sử dụng và thu hồi quyền bất cứ lúc nào.</li>
<li><strong>Thay đổi:</strong> Điều khoản có thể được cập nhật; ngày cập nhật được ghi ở đầu trang.</li>
</ol>
</section>
<section lang="en">
<h2>English</h2>
<ol>
<li><strong>Scope:</strong> ${esc(b.name)} provides a tool to publish and manage content on social media accounts you own or are authorized to manage.</li>
<li><strong>Your content:</strong> You are responsible for the content you publish and must comply with each platform's terms and community guidelines (${PLATFORMS}).</li>
<li><strong>Acceptable use:</strong> Do not use the tool for spam, impersonation, copyright infringement or any unlawful activity.</li>
<li><strong>Availability:</strong> The service depends on third-party APIs and is provided "as is" without guarantee of uninterrupted operation.</li>
<li><strong>Limitation of liability:</strong> We are not liable for indirect damages arising from use or interruption of the service, or from platform policy changes.</li>
<li><strong>Termination:</strong> You may stop using the service and revoke access at any time.</li>
<li><strong>Changes:</strong> These terms may be updated; the date at the top of this page reflects the latest version.</li>
</ol>
</section>`);

const deletion = (b) => layout(b, "Hướng dẫn xóa dữ liệu / Data Deletion Instructions", `
<section lang="vi">
<h2>Tiếng Việt</h2>
<p>Bạn có thể yêu cầu xóa toàn bộ dữ liệu mà ${esc(b.name)} lưu về bạn bằng một trong hai cách:</p>
<h3>Cách 1 — Gửi email yêu cầu</h3>
<p>Gửi email tới <a href="mailto:${esc(b.email)}?subject=Data%20deletion%20request">${esc(b.email)}</a> với tiêu đề "Yêu cầu xóa dữ liệu", kèm tên tài khoản/Trang liên quan. Chúng tôi sẽ xóa token, ID tài khoản và lịch sử đăng bài trong vòng <strong>30 ngày</strong> và phản hồi xác nhận qua email.</p>
<h3>Cách 2 — Tự gỡ quyền trên nền tảng</h3>
<ul>
<li><strong>Facebook / Instagram:</strong> Cài đặt &amp; quyền riêng tư → Cài đặt → Ứng dụng và trang web → chọn ${esc(b.name)} → Gỡ.</li>
<li><strong>Threads:</strong> Cài đặt → Tài khoản → Trang web và ứng dụng → Gỡ ${esc(b.name)}.</li>
<li><strong>YouTube / Google:</strong> myaccount.google.com/permissions → chọn ứng dụng → Xóa quyền truy cập.</li>
<li><strong>TikTok:</strong> Cài đặt và quyền riêng tư → Bảo mật → Ứng dụng và dịch vụ → Xóa quyền truy cập.</li>
</ul>
<p>Sau khi gỡ quyền, token không còn hiệu lực và chúng tôi không thể truy cập tài khoản của bạn. Dữ liệu còn lưu sẽ bị xóa khi bạn gửi yêu cầu theo Cách 1.</p>
</section>
<section lang="en">
<h2>English</h2>
<p>You can request deletion of all data ${esc(b.name)} stores about you in either of two ways:</p>
<h3>Option 1 — Email request</h3>
<p>Email <a href="mailto:${esc(b.email)}?subject=Data%20deletion%20request">${esc(b.email)}</a> with the subject "Data deletion request" and the related account/Page name. We will delete tokens, account IDs and publishing history within <strong>30 days</strong> and confirm by email.</p>
<h3>Option 2 — Remove access on the platform</h3>
<ul>
<li><strong>Facebook / Instagram:</strong> Settings &amp; privacy → Settings → Apps and websites → select ${esc(b.name)} → Remove.</li>
<li><strong>Threads:</strong> Settings → Account → Website permissions → Remove ${esc(b.name)}.</li>
<li><strong>YouTube / Google:</strong> myaccount.google.com/permissions → select the app → Remove access.</li>
<li><strong>TikTok:</strong> Settings and privacy → Security → Apps and services → Remove access.</li>
</ul>
<p>Once access is removed, the token is invalidated and we can no longer access your account. Any remaining stored data is deleted upon an Option 1 request.</p>
</section>`);

const indexPage = (b) => layout(b, b.name, `
<ul class="links">
<li><a href="privacy-policy.html">Chính sách quyền riêng tư / Privacy Policy</a></li>
<li><a href="terms-of-service.html">Điều khoản dịch vụ / Terms of Service</a></li>
<li><a href="data-deletion.html">Hướng dẫn xóa dữ liệu / Data Deletion Instructions</a></li>
</ul>`);

for (const b of brands) {
  if (!b.name || !b.email) throw new Error(`Brand "${b.slug}" thiếu name hoặc email`);
  if (b.slug && !/^[a-z0-9-]+$/.test(b.slug)) throw new Error(`slug "${b.slug}" chỉ được dùng a-z, 0-9, dấu gạch ngang`);
  const dir = join(root, b.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), indexPage(b));
  writeFileSync(join(dir, "privacy-policy.html"), privacy(b));
  writeFileSync(join(dir, "terms-of-service.html"), terms(b));
  writeFileSync(join(dir, "data-deletion.html"), deletion(b));
  console.log(`✓ ${b.slug || "(root)"} — ${b.name}`);
}
