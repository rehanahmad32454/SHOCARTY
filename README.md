# 🛒 Shocarty – Full Stack E-Commerce Application

Shocarty is a full-stack e-commerce web application built using the MERN stack. It provides a complete shopping experience with product browsing, search and filtering, cart management, order placement, payment integration, and an admin dashboard for managing store operations.

## 🌐 Live Demo

- **Frontend:** https://shocarty.vercel.app/
- **Backend:** https://shocarty.onrender.com/

## 🔑 Demo Accounts

Explore Shocarty using the demo accounts below.

| Role | Email | Password |
|---|---|---|
| Admin | demo.admin@shocarty.com | Admin@123 |
| Customer | demo.customer@shocarty.com | Customer@123 |

> These accounts are provided for demonstration purposes. Please use them to explore the application.

## 🚀 Tech Stack

### Frontend
- **React 19** – UI development
- **Vite** – Development server and build tool
- **Tailwind CSS 4** – Styling and responsive UI
- **Redux Toolkit** – State management
- **React Redux** – Redux integration
- **React Router 7** – Routing and navigation
- **Axios** – HTTP requests
- **React Hook Form** – Form handling and validation
- **Recharts** – Dashboard charts
- **React Hot Toast** – Notifications
- **React Icons** – Icons
- **React OTP Input** – OTP input interface

### Backend
- **Node.js** – JavaScript runtime
- **Express.js 5** – Backend framework and REST APIs
- **MongoDB** – NoSQL database
- **Mongoose 9** – MongoDB object modeling
- **JWT** – Access and refresh token authentication
- **bcrypt** – Password hashing
- **Cloudinary** – Image storage and management
- **Nodemailer** – Email delivery
- **Razorpay** – Online payment integration

## ✨ Features

### Authentication & Authorization
- User registration with email OTP verification
- Login and logout
- Access and refresh token-based authentication
- Secure HTTP-only cookies
- Forgot password and reset password functionality
- Role-based access control (Admin and Customer)
- User blocking and unblocking

### Product & Category Management
- Create, update, and delete products
- Create, update, and delete categories
- Product search
- Category-based filtering
- Price range filtering
- Sorting by price and name
- Pagination
- Product image uploads

### Shopping Cart
- Add products to cart
- Update product quantities
- Remove products from cart
- Cart item count and total price

### Orders & Payments
- Order placement and management
- Cash on Delivery (COD)
- Razorpay online payment integration
- Order status management
- Order history

### Admin Dashboard
- Total orders and customers
- Order status statistics
- Revenue overview
- Revenue visualization with charts

## 👥 User Roles

### Customer
- Browse and search products
- Filter and sort products
- View product details
- Manage shopping cart
- Place orders
- View order history
- Manage profile

### Admin
- Manage products and categories
- View and manage customers
- Block or unblock users
- Manage orders and order statuses
- Monitor dashboard statistics and revenue

## 💡 Project Highlights

- Full-stack application with separate frontend and backend architecture
- Centralized state management using Redux Toolkit
- Protected routes and role-based access control
- Access and refresh token authentication using HTTP-only cookies
- Secure API requests with CSRF protection
- Responsive user interface
- Skeleton loading states for improved user experience
- Product search, filtering, sorting, and pagination
- Integrated COD and Razorpay payment options
- Admin dashboard with revenue and order statistics

## 🏗️ Application Architecture

- React frontend communicates with the backend through REST APIs.
- Express.js handles routing, middleware, and business logic.
- MongoDB stores application data.
- Mongoose manages database schemas, queries, and operations.
- Redux Toolkit manages frontend application state.
- Cloudinary handles image storage.
- Nodemailer handles email delivery.
- Razorpay handles online payment processing.

## 🔐 Security Features

- Password hashing using bcrypt
- JWT-based authentication
- HTTP-only cookies for token storage
- CSRF protection
- Helmet security headers
- Rate limiting for API endpoints
- Role-based authorization
- Secure CORS configuration
- Protected routes and access control

## 📱 Responsive Design

Shocarty is designed to work across desktop, tablet, and mobile devices, providing a responsive shopping experience.

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rehanahmad32454/SHOCARTY.git
cd shocarty
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `shocarty_backend` folder and configure the required variables.

```env
PORT=
NODE_ENV=
CROSS_SITE=
FRONTEND_URL=

MONGODB_URL=
MAX_FILE_SIZE=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
JWT_ACCESS_EXPIRATION=
JWT_REFRESH_EXPIRATION=

CSRF_SECRET=

CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_CLOUD_NAME=
SHOCARTY_PROFILE=
SHOCARTY_PRODUCT=
SHOCARTY_ORDER=
SHOCARTY_CATEGORY=

MAIL_HOST=
MAIL_PORT=
MAIL_FROM_NAME=
MAIL_USER=
MAIL_PASS=

RAZORPAY_KEY=
RAZORPAY_SECRET=

AUTH_LIMIT_WINDOW=
AUTH_LIMIT_MAX=
NORMAL_WINDOW=
NORMAL_MAX=
SEARCH_WINDOW=
SEARCH_MAX=
```

### 4. Run the development server

**Backend:**

Open a terminal in the project root and run:

```bash
cd shocarty_backend
npm install
npm run dev
```

The backend runs on the port specified in your `.env` file (default: `4000`).

**Frontend:**

Open a separate terminal in the `SHOCARTY` root directory and run:

```bash
npm run dev
```

## 🌐 Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Image Storage:** Cloudinary

## 🔮 Future Enhancements

- Real-time order updates
- Product reviews and ratings
- Wishlist functionality
- Advanced analytics for the admin dashboard
- Improved automated testing
- Performance optimization and scalability

## ⚠️ Disclaimer

Shocarty is a portfolio and demonstration project, not a real commercial store. Orders and payments are intended for demonstration purposes only. No real products will be shipped or delivered.

## 👨‍💻 Author

**Rehan Ahmad**

- GitHub: [rehanahmad32454](https://github.com/rehanahmad32454)
- LinkedIn: [Rehan Ahmad](https://www.linkedin.com/in/rehanahmad32454)

---

If you find this project interesting, feel free to explore the repository or leave a star ⭐. Your support is appreciated!