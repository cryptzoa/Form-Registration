# 📝 User Registration App

Aplikasi registrasi dan login user dengan Node.js, MySQL, dan Tailwind CSS.

## ✨ Fitur

- ✅ **Registrasi User** dengan validasi lengkap
- ✅ **Login User** dengan autentikasi database
- ✅ **Password Hashing** menggunakan bcrypt
- ✅ **Show/Hide Password** toggle
- ✅ **Real-time Validation** di client-side
- ✅ **Server-side Validation** di backend
- ✅ **Form Fields**: Nama, Email, Phone, Jurusan, Password, Terms & Conditions

---

## 🚀 Cara Menjalankan

### 1. Clone Repository

```bash
git clone <repository-url>
cd W11-W12
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

**Via phpMyAdmin:**

1. Buka `http://localhost/phpmyadmin`
2. Pilih tab "SQL"
3. Import file `schema.sql`

**Via MySQL CLI:**

```bash
mysql -u root -p < schema.sql
```

### 4. Konfigurasi Environment

Copy `.env.example` menjadi `.env`:

```bash
copy .env.example .env
```

Edit file `.env` sesuaikan kredensial MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=user_registration
```

### 5. Jalankan Server

**Development mode (auto-restart):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

Server akan berjalan di: **http://localhost:3000**

### 6. Buka Aplikasi

1. **Halaman Registrasi**: Buka `index.html` dengan Live Server atau browser
2. **Halaman Login**: Buka `login.html`

---

## 📸 Screenshot

### Halaman Registrasi

![Registrasi Form](./screenshots/register.png)
_Form registrasi dengan validasi lengkap_

### Halaman Login

![Login Form](./screenshots/login.png)
_Form login dengan password toggle_

### Form Validation

![Validation](./screenshots/validation.png)
_Real-time validation error messages_

### Success State

![Success](./screenshots/success.png)
_Registrasi berhasil_

### Database

![Database](./screenshots/database.png)
_Data tersimpan di MySQL_

> **Note**: Untuk menambahkan screenshot, buat folder `screenshots` dan capture screenshot aplikasi Anda.

---

## 📊 Commit History

```
feat: initial project setup with tailwind
feat: add registration form with validation
feat: add backend server with express
feat: add mysql database integration
feat: add bcrypt password hashing
feat: add login page and authentication
feat: add phone and jurusan fields to registration
feat: add terms and conditions checkbox
feat: add show/hide password toggle
refactor: split app.js into modules (validators, ui, api)
fix: update phone input format to +62
refactor: rename major column to jurusan
docs: update documentation
```

### Git Commands untuk Commit:

```bash
# Initial setup
git add .
git commit -m "feat: initial project setup with tailwind"

# Registration form
git add index.html js/app.js
git commit -m "feat: add registration form with validation"

# Backend setup
git add server.js routes/ config/ package.json
git commit -m "feat: add backend server with mysql integration"

# Login feature
git add login.html js/login.js
git commit -m "feat: add login page and authentication"

# Form enhancements
git add index.html js/app.js schema.sql
git commit -m "feat: enhance registration with phone, jurusan, and terms fields"

# Password toggle
git add index.html login.html js/
git commit -m "feat: add show/hide password toggle feature"

# Refactoring modules
git add js/
git commit -m "refactor: modularize app.js into validators, ui-helpers, and api-service"

# Rename major to jurusan
git add schema.sql routes/users.js js/app.js js/api-service.js
git commit -m "refactor: rename major column to jurusan"

# Documentation
git add README.md
git commit -m "docs: update readme with setup instructions"
```

---

## 🛠️ Tech Stack

- **Frontend**: HTML, Tailwind CSS, Vanilla JavaScript (ES6 Modules)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Security**: bcrypt (password hashing)
- **Development**: nodemon (auto-restart)

---

## 📁 Struktur Project

```
W11-W12/
├── index.html              # Halaman registrasi
├── login.html              # Halaman login
├── server.js               # Express server
├── schema.sql              # Database schema
├── .env                    # Environment variables
├── config/
│   └── db.js              # MySQL configuration
├── routes/
│   └── users.js           # API routes (register & login)
├── js/
│   ├── app.js             # Registration form handler
│   ├── login.js           # Login form handler
│   ├── validators.js      # Validation logic
│   ├── ui-helpers.js      # UI manipulation helpers
│   └── api-service.js     # API calls service
├── src/
│   ├── input.css          # Tailwind input
│   └── output.css         # Compiled CSS
└── package.json           # Dependencies
```

---

## 🔐 API Endpoints

### `POST /api/users/register`

Registrasi user baru

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+628123456789",
  "jurusan": "Teknik Informatika",
  "password": "secure123"
}
```

**Response (Success):**

```json
{
  "success": true,
  "message": "Registrasi berhasil!",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+628123456789",
    "jurusan": "Teknik Informatika"
  }
}
```

### `POST /api/users/login`

Login user

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "secure123"
}
```

**Response (Success):**

```json
{
  "success": true,
  "message": "Login berhasil!",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 👨‍💻 Developer

**Nama**: Rayhan Soeangkupon Lubis (2025806013)
**Project**: Form Validasi dengan MySQL Backend  
**Tanggal**: 2 Desember 2025
