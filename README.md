# BongoCart – Premium E-Commerce Website

> **Tagline:** Find. Click. Delivered.  
> **Brand Identity:** Dark Charcoal / Near-Black (`#0b0f19`) • Vibrant Orange (`#f97316`) • Golden Yellow (`#f59e0b`)

BongoCart is a modern, fully functional, bilingual (English & Bangla) e-commerce platform designed for electronics, smartphones, laptops, PC hardware, and gadgets. Built with a responsive React frontend and a robust Node.js/Express/MongoDB backend, featuring automatic invoice generation, customer order tracking, WhatsApp notifications, and real-time Google Sheets synchronization.

---

## 🌟 Key Features

### 1. Website Identity & Branding
- **Official BongoCart Logo:** Displayed across the navigation bar, homepage, auth screens, admin dashboard, and printable invoices.
- **Brand Palette:** Dark Charcoal / Near-Black background with vibrant orange primary accents and golden yellow highlights.
- **Bengali Font Support:** Clean Bengali typography powered by `Noto Sans Bengali`.

### 2. Bilingual Support (English & বাংলা)
- Built-in centralized translation engine (`translations.js`).
- Dynamic language switcher in the navbar.
- Product titles, descriptions, categories, checkout forms, order statuses, and invoice memos display in English or Bangla.
- Language preference saved in `localStorage`.

### 3. Shopping Experience & Guest Checkout
- **No Forced Registration:** Customers can place orders directly as guests or sign in to save details.
- **Bangladeshi Mobile Validation:** 11-digit mobile validation (`01XXXXXXXXX`).
- **Dynamic Delivery Charges:** Automatic fee calculation (৳60 for Dhaka, ৳120 for outside Dhaka, or Free Shipping on orders over ৳5,000).
- **Payment Method:** Cash on Delivery (COD) with clear instructions.
- **Atomic Stock Management:** Prevents over-ordering and restores inventory if an order is cancelled.

### 4. Automatic Memo & Invoice Generation
- **Unique Memo Serial Numbers:** Backend-generated atomic serials (e.g., `BC-2026-000001`, `BC-2026-000002`).
- **Unique Order IDs:** Customer-friendly IDs (e.g., `BC-2026-XXXXX`).
- **Printable A4 Layout:** Professional, print-optimized document viewable and printable with a single click.
- **PDF Download & Sharing:** Print to PDF, copy invoice link, or share on WhatsApp and IMO.
- **Bilingual Invoices:** Toggle between English and Bangla on any generated memo.

### 5. Customer Order Tracking
- Dedicated Tracking page (`/tracking`).
- Secure lookup: Requires both **Order ID / Memo Serial** and the customer's **registered phone number** to prevent unauthorized order access.
- Live status progression timeline (Pending → Confirmed → Processing → Shipped → Delivered).
- Instant button to view, print, or download the official invoice memo.

### 6. WhatsApp & IMO Integration
- **Stage 1 (Active):** Automatic WhatsApp click-to-chat links with complete formatted order summary, memo serial, item breakdown, and delivery details.
- **Stage 2 (Prepared):** Backend architecture ready for official WhatsApp Business Cloud API (`server/integrations/whatsappService.js`).
- **IMO Fallback:** One-click sharing for IMO and SMS contacts.

### 7. Google Sheets Synchronization
- Every successfully placed order automatically records to Google Sheets across 17 structured columns:
  1. Order ID
  2. Memo Serial
  3. Order Date
  4. Customer Name
  5. Mobile Number
  6. WhatsApp Number
  7. IMO Number
  8. Delivery Address
  9. Products
  10. Quantities
  11. Subtotal (BDT)
  12. Delivery Charge (BDT)
  13. Discount (BDT)
  14. Total Amount (BDT)
  15. Payment Method
  16. Payment Status
  17. Order Status
- When order statuses are updated in the admin panel, the corresponding row in Google Sheets updates automatically.
- Ready-to-deploy Google Apps Script provided in `backend/google-apps-script.js`.

### 8. Dedicated Administrator Panel (`/admin`)
- Role-based JWT access control (customers cannot access admin endpoints).
- **10 Dashboard Metric Cards:**
  1. Total Sales (BDT)
  2. Total Products
  3. Total Categories
  4. Total Orders
  5. Pending Orders
  6. Confirmed Orders
  7. Processing Orders
  8. Shipped Orders
  9. Delivered Orders
  10. Cancelled Orders
- **Inventory Alerts:** Real-time monitoring of out-of-stock and low-stock items.
- **Product Management:** Full CRUD with English & Bangla names, descriptions, SKU, price, discount price, and multiple images.
- **Category Management:** Full CRUD with product deletion protection.
- **Order Management:** Filter by 7 order statuses, search by Order ID / Memo Serial / Customer / Mobile, update order status, add internal admin notes, re-sync to Google Sheets, and view full invoice.
- **Store Settings:** Configure official WhatsApp number, Google Sheets Webhook URL, shipping fees, and support contacts.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, React Router DOM 6, Lucide React Icons
- **Backend:** Node.js, Express, Mongoose (MongoDB Atlas with MongoMemoryServer fallback), JWT, Bcrypt
- **Styling:** Custom CSS variable design system matching BongoCart brand identity
- **Integrations:** Google Apps Script Webhook API, WhatsApp Business API

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/bongocart.git
cd bongocart

# Install root backend dependencies
npm install

# Install client frontend dependencies
cd client
npm install
cd ..
```

### 3. Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Default `.env` settings:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=bongocart_super_secret_jwt_key_2026_tech_store
LOW_STOCK_THRESHOLD=5
MONGODB_URI=mongodb+srv://... (or leave blank to use automatic in-memory MongoDB)
```

### 4. Database Seeding
Seed products, categories, default store settings, admin, and customer accounts:
```bash
node server/seed.js
```
**Default Credentials:**
- **Admin:** `admin@bongocart.com` / `admin123`
- **Customer:** `customer@bongocart.com` / `customer123`

### 5. Running the Application
```bash
# Build the client bundle
cd client && npm run build && cd ..

# Start the server (serves API and frontend on port 5000)
npm start
```
Open [http://localhost:5000](http://localhost:5000) in your browser.

---

## 📊 Google Sheets Setup Guide

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet named **BongoCart Orders**.
2. Click **Extensions** → **Apps Script**.
3. Delete any boilerplate code and paste the contents of `backend/google-apps-script.js`.
4. Click **Deploy** → **New deployment**.
5. Select **Web app**:
   - Description: `BongoCart Orders Webhook`
   - Execute as: `Me`
   - Who has access: `Anyone`
6. Click **Deploy**, authorize permissions, and copy the **Web app URL**.
7. In the BongoCart Admin Panel, navigate to **Store Settings** → paste the URL into **Google Sheets Web App Webhook URL** → click **Save Store Settings**.
8. Every new order and status change will now automatically populate your spreadsheet!

---

## 💬 WhatsApp Integration Guide

1. In the BongoCart Admin Panel, navigate to **Store Settings** → **Official Admin WhatsApp Number**.
2. Set your official business WhatsApp number (e.g., `+8801700123456`).
3. Whenever an order is placed, customer invoices generate click-to-chat links pre-filled with the order memo summary.
4. For Stage 2 direct WhatsApp Cloud API delivery, add `WHATSAPP_PHONE_NUMBER_ID` and `WHATSAPP_CLOUD_API_TOKEN` to `.env`.

---

## 🌐 Deployment to Free Hosting

### Frontend (GitHub Pages)
1. In `client/package.json`, set `"homepage": "https://<yourusername>.github.io/bongocart"`
2. Set Vite base URL in `client/vite.config.js`: `base: '/bongocart/'`
3. Deploy frontend using GitHub Actions or `gh-pages`:
   ```bash
   cd client
   npm run build
   ```

### Backend (Render, Railway, or VPS)
1. Create a free web service on [Render](https://render.com) or [Railway](https://railway.app).
2. Connect your GitHub repository.
3. Set environment variables:
   - `NODE_ENV=production`
   - `JWT_SECRET=your_secure_secret`
   - `MONGODB_URI=mongodb+srv://...` (from free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
4. Build command: `npm install && cd client && npm install && npm run build`
5. Start command: `node server/index.js`

---

## 📄 License
This project is licensed under the MIT License. Developed for **BongoCart – Find. Click. Delivered.**

