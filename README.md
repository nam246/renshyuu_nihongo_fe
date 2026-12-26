# Renshyuu Nihongo Frontend

Giao diện web hỗ trợ học tiếng Nhật và luyện thi JLPT. Dự án được xây dựng bằng Next.js App Router, tập trung vào ba luồng chính: học từ vựng/ngữ pháp/Hán tự, làm bài luyện tập và theo dõi tiến độ học tập.

## Công nghệ

- Next.js 16 và React 19
- TypeScript với strict mode
- Tailwind CSS 4
- Shadcn UI / Radix UI
- NextAuth.js với Credentials provider
- TanStack Form và TanStack Table
- Recharts và Sonner
- pnpm

## Tính năng

### Học tập

- Học ngữ pháp theo cấp độ JLPT N5-N1.
- Học từ vựng theo từ, cách đọc, nghĩa, loại từ, ví dụ và nguồn giáo trình.
- Học Hán tự với âm On, âm Kun, nghĩa, số nét và ví dụ.
- Xem bài học theo số thứ tự, bao gồm các phần từ vựng, ngữ pháp, Kanji, đọc và nghe.
- Lưu bookmark cho ngữ pháp, từ vựng và Kanji.

### Luyện tập

- Làm quick test.
- Làm mock test theo cấp độ.
- Luyện flashcard.
- Luyện đọc và nghe.
- Theo dõi câu hỏi, đáp án, tiến độ và thời gian làm bài.

### Tài khoản và quản trị

- Đăng nhập và đăng ký bằng Credentials.
- Quản lý profile, cài đặt và thống kê học tập.
- Dashboard với biểu đồ hoạt động theo tuần, thời gian học, bài học gần đây và tổng quan tiến độ.
- Trang quản lý người dùng và nội dung luyện thi dành cho vai trò quản trị.

### Giao diện

- Sidebar, header, breadcrumb và notification.
- Dark/light/system theme.
- Responsive layout.
- Trang marketing gồm hero, feature, cấp độ JLPT và FAQ.
- Alert, dialog, table, form, tooltip, sheet và các thành phần UI của Shadcn.

> Một số route và dữ liệu hiện đang dùng mock data hoặc đang được tiếp tục phát triển. Luồng nghiệp vụ thực tế phụ thuộc vào backend được cấu hình qua các biến môi trường.

## Yêu cầu môi trường

- Node.js 20 trở lên
- pnpm
- Backend API tương thích
- Google OAuth chỉ cần thiết nếu provider OAuth được kích hoạt

## Cài đặt

```bash
pnpm install
```

Sao chép file mẫu môi trường:

```bash
cp .env.example .env.local
```

Cấu hình các biến:

```dotenv
# Server-side
API_URL=http://localhost:4000

# Client-side
NEXT_PUBLIC_API_URL=http://localhost:4000

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# Google OAuth (tùy chọn)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

Chạy development server:

```bash
pnpm dev
```

Mặc định ứng dụng chạy tại `http://localhost:3000`.

## Scripts

| Lệnh | Chức năng |
| --- | --- |
| `pnpm dev` | Chạy Next.js development server |
| `pnpm build` | Build production |
| `pnpm start` | Chạy production build |
| `pnpm lint` | Chạy ESLint |

## Phân thư mục

```text
.
├── app/                         # Route và layout theo App Router
│   ├── (auth)/                  # Đăng nhập, đăng ký
│   ├── (learning)/              # Ngữ pháp, từ vựng, Kanji và bài học
│   ├── (practice)/              # Flashcard, mock test, quick test
│   ├── api/                     # Route handlers, bao gồm NextAuth
│   ├── _private/                # Nội dung/dashboard UI nội bộ
│   ├── _public/                 # Các trang và thành phần public
│   ├── dashboard/               # Dashboard người dùng
│   ├── profile/                 # Trang profile
│   ├── settings/                # Cài đặt người dùng
│   └── layout.tsx               # Root layout
├── components/
│   ├── auth/                    # Login/register components
│   ├── entities/                # Card, badge, list, entity controls
│   ├── featured/                # Components theo feature hoặc trang
│   ├── form/                    # Form thêm/sửa dữ liệu
│   ├── layout/                  # Header, sidebar, footer, shell
│   ├── test-detail/             # Components cho màn hình làm bài
│   └── ui/                      # Primitive UI của Shadcn/Radix
├── hooks/                       # React custom hooks
├── lib/
│   ├── api-client.ts            # Fetch và Axios API client
│   ├── auth.ts                  # Cấu hình NextAuth
│   ├── bookmark.ts              # Logic bookmark
│   ├── data.ts                  # Dữ liệu chia sẻ
│   ├── mock-data.ts             # Mock data phát triển
│   ├── constant.ts              # Hằng số
│   └── utils.ts                 # Utility chung
├── public/data/                 # Dữ liệu tĩnh
├── styles/globals.css           # Tailwind và theme CSS
└── types/                       # Domain types và NextAuth augmentation
```

Các thư mục có tiền tố `_` trong `app` không tự tạo URL route. Route groups `(auth)`, `(learning)` và `(practice)` nhóm layout/page mà không xuất hiện trong URL.

## Route chính

| Route | Chức năng |
| --- | --- |
| `/` | Trang chủ |
| `/login`, `/register` | Xác thực |
| `/grammar`, `/vocabulary`, `/kanji` | Danh sách học tập |
| `/lesson` | Danh sách bài học |
| `/lesson/[lessonNumber]` | Chi tiết bài học |
| `/flashcards` | Luyện flashcard |
| `/quick-test` | Bài kiểm tra nhanh |
| `/mock-test` | Danh sách mock test |
| `/mock-test/[id]` | Chi tiết mock test |
| `/read-and-listen` | Luyện đọc và nghe |
| `/dashboard` | Dashboard thống kê |
| `/profile`, `/settings` | Thông tin và cài đặt tài khoản |
| `/activities` | Hoạt động gần đây |

Một số route quản trị/nội dung:

- `/add-vocabulary`
- `/add-grammar`
- `/add-kanji`
- `/add-question`
- `/mock-test-builder`
- `/bookmarked-vocabulary`
- `/bookmarked-grammar`
- `/bookmarked-kanji`
- `/user-management`

## Quy ước code

### Naming

- Component và type: `PascalCase`.
- Hook: `useCamelCase`, ví dụ `usePagination`.
- Function và biến: `camelCase`.
- Route segment và thư mục feature: `kebab-case` hoặc theo tên route Next.js.
- Enum/type domain đặt trong `types/types.ts`.
- React component file dùng `.tsx`; utility và cấu hình dùng `.ts`.

### Component

- Ưu tiên Server Component, chỉ thêm `'use client'` khi cần state, browser API hoặc event.
- `components/ui/` dành cho primitive UI tái sử dụng.
- `components/featured/` và `components/entities/` dành cho component theo nghiệp vụ.
- Không import bằng đường dẫn tương đối xuyên thư mục; dùng alias `@/`.

Ví dụ:

```tsx
import { Button } from '@/components/ui/button';
import { apiClient } from '@/lib/api-client';
```

### Style

- Dùng Tailwind utility class, tránh tạo CSS tùy ý nếu utility đã đáp ứng.
- Theme màu dùng CSS variable của Tailwind/Shadcn trong `styles/globals.css`.
- Component UI mặc định theo style `new-york` của Shadcn.
- Icon library chính là `lucide-react`.
- Format mặc định của dự án sử dụng dấu tab và dấu nháy đơn trong TypeScript/TSX.

### TypeScript

- Bật strict mode; không dùng `any` nếu chưa có nguyên nhân rõ ràng.
- API response và domain model nên được khai báo trong `types/types.ts` hoặc gần feature.
- Ưu tiên interface/type rõ ràng cho props, response và state.

### Data và API

- Dùng `NEXT_PUBLIC_API_URL` cho client-side request.
- Dùng `API_URL` cho server-side NextAuth/API logic.
- Gửi access token qua `Authorization: Bearer <token>` trong các API client.
- Không commit secret hoặc token; chỉ commit `.env.example` và dùng `.env.local` ở máy local.

### Git

- Commit message nên ngắn gọn, dùng dạng động từ: `add`, `fix`, `update`, `refactor`.
- Trước khi tạo pull request, chạy:

```bash
pnpm lint
pnpm build
```

## Hướng phát triển

- Hoàn thiện tích hợp API cho các trang học tập và quản trị.
- Thêm test cho route, component và logic API.
- Chuẩn hóa dữ liệu mock và chuyển dần sang backend response type.
- Bổ sung loading, error và empty state nhất quán.
- Cân nhắc thêm i18n nếu sản phẩm hỗ trợ nhiều ngôn ngữ.
