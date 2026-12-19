# legal-pages

Trang Privacy Policy, Terms of Service và Data Deletion dùng chung cho các app (Meta, Google/YouTube, TikTok…), host miễn phí trên GitHub Pages.

## Link

| Trang | URL |
|---|---|
| Privacy Policy | https://vilo0411.github.io/legal-pages/privacy-policy.html |
| Terms of Service | https://vilo0411.github.io/legal-pages/terms-of-service.html |
| Data Deletion | https://vilo0411.github.io/legal-pages/data-deletion.html |

## Thêm app / thương hiệu mới

1. Thêm một mục vào `brands.json`:
   ```json
   { "slug": "ten-brand", "name": "Tên App", "email": "email@lienhe.com", "address": "", "website": "" }
   ```
   `slug` rỗng = trang gốc. `slug` khác = thư mục con `/ten-brand/`.
2. Sinh lại HTML và đẩy lên:
   ```bash
   node build.mjs
   git add -A && git commit -m "Add ten-brand" && git push
   ```
3. Sau khoảng 1 phút, link mới có dạng `https://vilo0411.github.io/legal-pages/ten-brand/privacy-policy.html`.

Đừng sửa trực tiếp file `.html`: chỉ sửa `brands.json` hoặc template trong `build.mjs`, rồi chạy lại build.
