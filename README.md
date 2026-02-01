# BOCCHI-ACCECOIRES--SHOP

Bu online magazinda asosan anime shinavandalari uchun yaratilgan va asosan animega oid mahsulotlar bo'ladi.
Bochchi-shop deb nomlanganining asosiy sabablaridan biri hech qanday ismni haqorat qilish emas. Bochchi bu yaponlarning Mahalliy so'zlaridan biri yani bir o'zi degan ma'noni anglatadi.Bu nomni qo'yishimdan maqsad asosan bu project ustida o'zim ishlaganim tufayli bo'ldi.

## Texnologiyalar

- **NestJS** - Progressive Node.js framework
- **PostgreSQL** - Relational database
- **TypeORM** - ORM for TypeScript
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **class-validator** - DTO validation

## Xususiyatlar

### Authentication & Authorization
-  User registration
-  Email verification (OTP)
-  Login with JWT
-  Password reset
-  Role-based access control (User/Admin/SuperAdmin)
-  Refresh tokens
-  Auto-create SuperAdmin on server start

### Product Management
-  CRUD operations for products
-  Category management
-  Product filtering by category
-  Stock management
-  Product activation/deactivation

### Shopping Cart
-  Add/remove products
-  Update quantities
-  Clear cart
-  User-specific carts

### Orders
-  Create orders from cart
-  Order history
-  Order status management
-  Stock deduction on order

### Reviews & Ratings
-  Add product reviews
-  Rating system (1-5)
-  Delete own reviews

### Favorites
-  Add/remove favorites
-  View favorite products

### User Management (Admin/SuperAdmin)
-  View all users
-  Create admin users (SuperAdmin only)
-  Change user roles (SuperAdmin only)
-  Delete users
-  View profile

## O'rnatish

### 1. Dependencies o'rnatish

```bash
npm install
```

### 2. Database yaratish

PostgreSQL'da `bocchi_db` nomli database yarating:

```sql
CREATE DATABASE bocchi_db;
```

### 3. Environment variables

`.env.example` faylini `.env` ga nusxalang va o'zgartirishlarni kiriting:

```bash
cp .env.example .env
```

`.env` fayl misoli:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=ecommerce

JWT_SECRET=yashirinkalityoziladi
JWT_EXPIRES_IN=1d
JWT_REFRESH_SECRET=engkuchliparol
JWT_REFRESH_EXPIRES_IN=7d

PORT=3000
NODE_ENV=development

# SuperAdmin (avtomatik yaratiladi)
SUPERADMIN_EMAIL=superadmin@gmail.com
SUPERADMIN_PASSWORD=Superadmin123!
SUPERADMIN_USERNAME=superadmin
```

** Muhim:** Server birinchi marta ishga tushganda SuperAdmin avtomatik yaratiladi. Keyin parolni o'zgartirishni unutmang!

### 4. Loyihani ishga tushirish

Development :

```bash
npm run start:dev
```

Production :

```bash
npm run build
npm run start:prod
```

Server ushbu manzilda ishga tushadi: `http://localhost:3000/api`

## API Endpoints

### Authentication

```
POST   /api/auth/register          - Ro'yxatdan o'tish
POST   /api/auth/login             - Tizimga kirish
POST   /api/auth/verify-otp        - Email tasdiqlash
POST   /api/auth/forgot-password   - Parolni tiklash (OTP yuborish)
POST   /api/auth/reset-password    - Yangi parol o'rnatish
```

### Categories

```
GET    /api/categories             - Barcha kategoriyalar
GET    /api/categories/:id         - Bitta kategoriya
POST   /api/categories             - Kategoriya qo'shish (Admin)
PATCH  /api/categories/:id         - Kategoriya yangilash (Admin)
DELETE /api/categories/:id         - Kategoriya o'chirish (Admin)
```

### Products

```
GET    /api/products               - Barcha mahsulotlar
GET    /api/products?categoryId=1  - Kategoriya bo'yicha filter
GET    /api/products/:id           - Bitta mahsulot
POST   /api/products               - Mahsulot qo'shish (Admin)
PATCH  /api/products/:id           - Mahsulot yangilash (Admin)
DELETE /api/products/:id           - Mahsulot o'chirish (Admin)
```

### Cart

```
GET    /api/cart                   - Savatni ko'rish
POST   /api/cart/items             - Savatga mahsulot qo'shish
PATCH  /api/cart/items/:id         - Mahsulot sonini yangilash
DELETE /api/cart/items/:id         - Mahsulotni savatdan o'chirish
DELETE /api/cart                   - Savatni tozalash
```

### Orders

```
GET    /api/orders                 - Buyurtmalar tarixi
GET    /api/orders/:id             - Bitta buyurtma
POST   /api/orders                 - Buyurtma yaratish
PATCH  /api/orders/:id/status      - Buyurtma statusini yangilash (Admin)
```

### Reviews

```
GET    /api/reviews/product/:productId  - Mahsulot sharhlarini ko'rish
POST   /api/reviews                     - Sharh qo'shish
DELETE /api/reviews/:id                 - Sharhni o'chirish
```

### Favorites

```
GET    /api/favorites              - Sevimli mahsulotlar
POST   /api/favorites              - Sevimlilarga qo'shish
DELETE /api/favorites/:productId   - Sevimlilardan o'chirish
```

### Users (Admin/SuperAdmin)

```
GET    /api/users                  - Barcha foydalanuvchilar (Admin/SuperAdmin)
GET    /api/users/profile          - O'z profilini ko'rish
POST   /api/users/admin            - Admin yaratish (faqat SuperAdmin)
PATCH  /api/users/:id/role         - Foydalanuvchi rolini o'zgartirish (faqat SuperAdmin)
DELETE /api/users/:id              - Foydalanuvchini o'chirish (Admin/SuperAdmin)
```

## Ma'lumotlar Bazasi Struktura

Loyihada quyidagi jadvallar mavjud:

- **users** - Foydalanuvchilar
- **auth_sessions** - JWT refresh tokenlar
- **otp_codes** - Email tasdiqlash va parol tiklash kodlari
- **categories** - Mahsulot kategoriyalari
- **products** - Mahsulotlar
- **carts** - Savatlar
- **cart_items** - Savat elementlari
- **orders** - Buyurtmalar
- **order_items** - Buyurtma elementlari
- **payments** - To'lovlar
- **reviews** - Mahsulot sharhlari
- **favorites** - Sevimli mahsulotlar


**Kerakli:** Agar Admin yaratilgan bo'lsa va keyinchalik qayta login qilish kerak bo'lsa, oddiy login endpoint ishlatiladi.





## Security

- Parollar bcrypt bilan hash qilinadi
- JWT token authentication
- Role-based access control
- Input validation with class-validator
- SQL injection himoyasi (TypeORM)

### Role Hierarchy

1. **SUPERADMIN** (Eng yuqori huquq)
   - Server yonganda avtomatik yaratiladi
   - Admin yarata oladi
   - Barcha foydalanuvchilarni ko'ra oladi
   - Foydalanuvchi rollarini o'zgartira oladi
   - Hamma narsaga to'liq huquq

2. **ADMIN**
   - SuperAdmin tomonidan yaratiladi
   - Product/Category CRUD
   - Foydalanuvchilarni ko'rish va o'chirish
   - Order statuslarini boshqarish

3. **USER** (Oddiy foydalanuvchi)
   - Ro'yxatdan o'tish orqali yaratiladi
   - Mahsulotlarni ko'rish
   - Savat va buyurtmalar
   - Sharh va sevimlilar



## Muallif

Abdulhamid A'zamov