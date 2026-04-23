# Inventory Management System (React-Free)

This is a simple Inventory Management System built with:

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB

## Features

- User Register/Login with JWT
- Dashboard statistics
- Product management
- Category management
- Supplier management
- Static frontend served by Express

## Setup Steps

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env`

Copy `.env.example` to `.env` and update values.

Example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/inventory_management
JWT_SECRET=your_super_secret_key
```

### 3. Start MongoDB

Make sure MongoDB is running locally.

### 4. Run the project

```bash
npm run dev
```

or

```bash
npm start
```

### 5. Open in browser

```bash
http://localhost:5000
```

## Important

This project does not use React. The frontend is inside the `public` folder.
