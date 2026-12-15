# Library \& Book Rental Management System

A full-stack Library \& Book Rental Management System built using the MERN stack with TypeScript. The application allows users to browse books, search and filter the catalog, manage a rental cart, complete mock checkouts, and view their rental history.

## Features

### User Authentication

* User registration with email verification using OTP.
* Resend email verification OTP.
* Secure password hashing using bcrypt.
* JWT-based authentication.
* Protected API routes.
* User profile retrieval.

### Book Catalog

* Browse the available book collection.
* View individual book details.
* Book covers stored and served using MongoDB GridFS.
* Support for multiple book formats:

  * E-Book
  * Paperback
  * Hardcover
* Book categories:

  * Fiction
  * Non-Fiction
  * Academic
  * Comics
* Display available copies for each format.
* Seed script containing 20 demo books.

### Search, Filtering \& Pagination

* Search books by title, author, and description.
* Filter books by category.
* Filter books by format.
* Filter books by availability.
* Combine multiple search and filter options.
* Paginate catalog results.

### Rental Cart

* Add books to the cart without logging in.
* Select a preferred book format.
* Update item quantities.
* Remove items from the cart.
* Persist authenticated users' carts in MongoDB.
* Merge guest cart items into the user's cart after login.

### Checkout \& Orders

* Mock checkout process.
* Validate book availability before checkout.
* Calculate rental fees based on book format and quantity.
* Store rental orders in MongoDB.
* Use MongoDB transactions to maintain data consistency during checkout.
* Automatically calculate the due date (14 days from the rental date).
* Send order confirmation emails using Nodemailer.
* View previous rentals through the My Rentals page.

### Optional Book Creation

* API endpoint for creating books with cover image uploads.
* Store uploaded cover images in MongoDB GridFS.

## Technology Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* React Router
* Axios
* Lucide React

### Backend

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* MongoDB GridFS
* JWT
* bcryptjs
* Multer
* Nodemailer

## Rental Fee Structure

Rental fees are calculated according to the selected book format.

|Book Format|Rental Fee|
|-|-:|
|E-Book|LKR 200|
|Paperback|LKR 300|
|Hardcover|LKR 500|

The total rental fee is calculated using the selected format and quantity of each book.

## Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* MongoDB
* Git

**Important:** MongoDB must run as a replica set because the checkout process uses MongoDB transactions. A standalone MongoDB instance does not support these transactions.

## Installation \& Setup

### 1\. Clone the Repository

```bash
git clone https://github.com/Hasith-Kenula/library-book-rental-system.git
```

Navigate into the project:

```bash
cd library-book-rental-system
```

### 2\. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory and configure the following environment variables:

```env
PORT=5000
NODE\_ENV=development
MONGODB\_URI=mongodb://127.0.0.1:27017/library-book-rental?replicaSet=rs0
EMAIL\_USER=your\_email\_address
EMAIL\_APP\_PASSWORD=your\_email\_app\_password
JWT\_SECRET=your\_secure\_jwt\_secret
JWT\_EXPIRES\_IN=1d
CLIENT\_URL=http://localhost:5173
```

#### Environment Variables

|Variable|Description|
|-|-|
|PORT|Backend server port|
|NODE\_ENV|Application environment|
|MONGODB\_URI|MongoDB connection string|
|EMAIL\_USER|Email address used to send OTP and order confirmation emails|
|EMAIL\_APP\_PASSWORD|App password for the email account|
|JWT\_SECRET|Secret key used to sign JWT tokens|
|JWT\_EXPIRES\_IN|JWT token expiration time|
|CLIENT\_URL|Frontend application URL used for CORS configuration|

**Email Configuration:** If you use Gmail, enable 2-Step Verification and generate a Google App Password. Use that App Password as `EMAIL\_APP\_PASSWORD`, not your regular Gmail password.

### 3\. MongoDB Replica Set Configuration

The application uses MongoDB transactions during checkout. Therefore, configure your local MongoDB server as a replica set.

For a local MongoDB installation:

1. Open the MongoDB configuration file (`mongod.cfg`).
2. Add the following configuration:

```yaml
replication:
  replSetName: rs0
```

3. Restart the MongoDB service.
4. Open MongoDB Shell:

```bash
mongosh
```

5. Initialize the replica set if it has not already been initialized:

```javascript
rs.initiate()
```

6. Verify the replica set status:

```javascript
rs.status()
```

Wait until the replica set member becomes `PRIMARY`.

Use the following connection string in your backend `.env` file:

```env
MONGODB\_URI=mongodb://127.0.0.1:27017/library-book-rental?replicaSet=rs0
```

If you use MongoDB Atlas or another hosted MongoDB provider, make sure the cluster supports replica sets and transactions.

### 4\. Seed Demo Books

The project includes a seed script containing 20 demo books.

Run the following command from the backend directory:

```bash
npm run seed:books
```

The seed script:

* Creates missing demo books.
* Updates existing demo books using their titles.
* Uploads book cover images to MongoDB GridFS.
* Replaces old cover images when updating existing books.
* Removes unreferenced files from the `bookCovers` GridFS bucket.

The seed script can be executed again without creating duplicate copies of the seeded books.

### 5\. Run the Backend

Start the development server:

```bash
npm run dev
```

To build the backend:

```bash
npm run build
```

To run the compiled application:

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

### 6\. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE\_API\_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

### 7\. Frontend Build \& Lint

Build the frontend:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

To preview the production build:

```bash
npm run preview
```

## API Documentation

All API endpoints use the following base URL:

```text
http://localhost:5000/api
```

### Authentication Routes

|Method|Endpoint|Access|Description|
|-|-|-|-|
|POST|`/auth/register`|Public|Register a new user|
|POST|`/auth/verify-email`|Public|Verify email using OTP|
|POST|`/auth/resend-otp`|Public|Resend verification OTP|
|POST|`/auth/login`|Public|Authenticate a user|
|GET|`/auth/profile`|Protected|Get authenticated user profile|

### Book Routes

|Method|Endpoint|Access|Description|
|-|-|-|-|
|GET|`/books`|Public|Get books with search, filters, and pagination|
|GET|`/books/:id`|Public|Get book details|
|GET|`/books/:id/cover`|Public|Retrieve a book cover image|
|POST|`/books`|Public|Create a book with a cover image|

The book creation endpoint is an optional feature. It accepts `multipart/form-data` with the cover image uploaded using the `coverImage` field.

### Cart Routes

All cart routes require authentication.

|Method|Endpoint|Access|Description|
|-|-|-|-|
|GET|`/cart`|Protected|Get the authenticated user's cart|
|POST|`/cart/items`|Protected|Add an item to the cart|
|POST|`/cart/merge`|Protected|Merge guest cart with the user's cart|
|PATCH|`/cart/items/:bookId`|Protected|Update a cart item's quantity or format|
|DELETE|`/cart/items/:bookId`|Protected|Remove an item from the cart|

### Checkout Routes

|Method|Endpoint|Access|Description|
|-|-|-|-|
|POST|`/checkout`|Protected|Complete mock checkout and create a rental order|

### Order Routes

|Method|Endpoint|Access|Description|
|-|-|-|-|
|GET|`/orders/my-orders`|Protected|Retrieve the authenticated user's rental orders|

### Authentication

Protected endpoints require a valid JWT token in the request header:

```http
Authorization: Bearer YOUR\_JWT\_TOKEN
```

## Search \& Filtering Examples

The book catalog supports query parameters for searching, filtering, and pagination.

Example requests:

```http
GET /api/books?search=Harry
GET /api/books?category=Fiction
GET /api/books?format=Paperback
GET /api/books?available=true
GET /api/books?page=1\&limit=10
```

Search and filter parameters can also be combined:

```http
GET /api/books?search=Harry\&category=Fiction\&format=Paperback\&available=true\&page=1\&limit=10
```

## Important Notes

* The checkout process is a mock checkout; no real payment gateway is integrated.
* Rental duration is 14 days.
* Rental fees depend on the selected book format and quantity.
* Book cover images are stored in MongoDB GridFS rather than external image URLs.
* MongoDB transactions require a replica-set-enabled MongoDB deployment.
* Guest cart data is maintained on the client side until the user logs in and merges the cart.
* Email functionality requires valid email credentials and an app password.
* The project is developed as part of a technical assessment, with a focus on backend functionality and practical full-stack implementation.

## Author

**Hasith Kenula Fernando**

* GitHub: [Hasith-Kenula](https://github.com/Hasith-Kenula)

\---

*Developed using the MERN stack with TypeScript.*

