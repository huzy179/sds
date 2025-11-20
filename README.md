# 🚗 Smart Driving School (SDS)

Hệ thống quản lý trung tâm đào tạo lái xe thông minh với tính năng đặt lịch học tự động, quản lý lịch sử học viên và tư vấn lộ trình học bằng AI.

## 📋 Tính năng chính

- ✅ **Đặt lịch học tự động**: Hệ thống tự động phân bổ giáo viên và xe cho học viên
- 📅 **Quản lý lịch học**: Xem lịch sử, hủy lịch học dễ dàng
- 🔐 **Đăng nhập đơn giản**: Đăng nhập bằng Learner ID
- 🤖 **AI Tư vấn**: Nhận lời khuyên cá nhân hóa về lộ trình học từ AI (OpenRouter + Gemini)

## 🏗️ Kiến trúc hệ thống

```
smart-driving-school/
├── sds-backend/          # NestJS Backend API
├── sds-frontend/         # Next.js Frontend
└── docker-compose.yml    # PostgreSQL Database
```

## 🚀 Hướng dẫn cài đặt

### Yêu cầu hệ thống

- **Node.js**: v18 trở lên
- **npm**: v9 trở lên
- **Docker**: Để chạy PostgreSQL

### Bước 1: Clone dự án

```bash
git clone https://github.com/huzy179/sds.git
cd sds
```

### Bước 2: Cài đặt Backend

```bash
cd sds-backend
npm install
```

**Tạo file `.env`** trong thư mục `sds-backend`:

```env
DATABASE_URL="postgresql://sds_user:sds_password@localhost:5433/sds_db"
OPENROUTER_API_KEY="sk-or-v1-YOUR_KEY_HERE"
```

> ⚠️ **Lưu ý**: Bạn cần đăng ký tài khoản [OpenRouter](https://openrouter.ai/) để lấy API key cho tính năng AI.

**Khởi động PostgreSQL bằng Docker**:

```bash
cd ..
docker-compose up -d
```

**Chạy migration và seed dữ liệu**:

```bash
cd sds-backend
npx prisma migrate dev
npx prisma db seed
```

**Khởi động Backend**:

```bash
npm run start:dev
```

Backend sẽ chạy tại: `http://localhost:8000`

### Bước 3: Cài đặt Frontend

Mở terminal mới:

```bash
cd sds-frontend
npm install
```

**Tạo file `.env.local`** trong thư mục `sds-frontend`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Khởi động Frontend**:

```bash
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:3000`

### Bước 4: Truy cập ứng dụng

1. Mở trình duyệt và truy cập: `http://localhost:3000`
2. Đăng nhập bằng một Learner ID (ví dụ: `1`, `2`, `3`...)
3. Bắt đầu sử dụng!

## 🧪 Kiểm tra dữ liệu test

Để tìm Learner ID và Session có sẵn trong database:

```bash
cd sds-backend
npx ts-node find-test-data.ts
```

## 📚 Công nghệ sử dụng

### Backend
- **NestJS**: Framework Node.js
- **Prisma**: ORM cho PostgreSQL
- **PostgreSQL**: Database
- **OpenRouter + Gemini**: AI API

### Frontend
- **Next.js 16**: React Framework
- **TailwindCSS**: Styling
- **Axios**: HTTP Client
- **React Calendar**: Date picker

## 🗂️ Cấu trúc Database

- **Instructor**: Giáo viên
- **Learner**: Học viên
- **TrainingSession**: Buổi học (có giáo viên, thời gian, số lượng học viên)
- **Booking**: Đặt lịch (liên kết học viên với buổi học)

## 🛠️ Scripts hữu ích

### Backend

```bash
npm run start:dev      # Chạy dev mode
npm run format         # Format code với Prettier
npm run lint           # Kiểm tra lỗi ESLint
npx prisma studio      # Mở Prisma Studio để xem database
```

### Frontend

```bash
npm run dev            # Chạy dev mode
npm run build          # Build production
npm run lint           # Kiểm tra lỗi ESLint
```

## 🔧 Troubleshooting

### Lỗi kết nối Database

Kiểm tra Docker container đang chạy:

```bash
docker ps
```

Nếu không thấy container `postgres`, chạy lại:

```bash
docker-compose up -d
```

### Lỗi CORS

Đảm bảo backend đã enable CORS trong `sds-backend/src/main.ts`:

```typescript
app.enableCors();
```

### Lỗi AI không hoạt động

Kiểm tra `OPENROUTER_API_KEY` trong file `.env` của backend đã được cấu hình đúng chưa.

## 📝 License

MIT

## 👥 Đóng góp

Mọi đóng góp đều được hoan nghênh! Hãy tạo Pull Request hoặc Issue nếu bạn có ý tưởng cải thiện.
