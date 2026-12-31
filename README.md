### Inventory Management Backend. 

  - This codebase involves building of REST APIs used in managing shoe inventories.
  

## Features

- User authentication and authorization.
- RESTful API endpoints.
- Database integration using MongoDB.
- CRUD operations.
- Input validation and error handling.
- Secure API endpoints using JWT authentication.
- Real time Notification.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object data modeling.
- **JWT** – Authentication and authorization.
- **Bcrypt** – Password hashing.
- **dotenv** – Environment variable management.
- **socket.io** – Real time Notifications.
- **cloudinary** – Image Upload.

## Project Structure

## Project Structure

```text
inventory-backend/
│
├── src/
│   ├── config/
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   ├── admin.controller.js
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   │
│   ├── db/
│   │   └── connectDB.js
│   │
│   ├── middlewares/
│   │   └── verifyJWT.js
│   │
│   ├── models/
│   │   ├── category.model.js
│   │   ├── notifications.model.js
│   │   ├── sales.model.js
│   │   ├── stock.model.js
│   │   ├── supplier.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── admin.routes.js
│   │   ├── auth.routes.js
│   │   └── user.routes.js
│   │
│   ├── utils/
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── socket.js
└── vercel.json
```



## Prerequisites

Before running this project, ensure you have installed:

- [Node.js](https://nodejs.org/) (version 20 or later, or the version required by the project).
- npm (comes with Node.js).
- MongoDB (local installation or MongoDB Atlas account).
- Git.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/miiju106/Inventory-backend.git
```

### 2. Navigate to the project directory

```bash
cd inventory-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```bash
touch .env
```

Add the required environment variables:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your actual configuration.

**Important:** Never commit your `.env` file or expose your database credentials, API keys, or JWT secrets publicly.

### 5. Start the application

For development:

```bash
npm run watch
```


## Testing the API

You can test the API endpoints using:

- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- cURL


## Error Handling

The application implements error handling for common API errors, including:

- 400 – Bad Request.
- 401 – Unauthorized.
- 403 – Forbidden.
- 404 – Resource Not Found.
- 500 – Internal Server Error.

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| PORT | Server port | Yes |
| MONGODB_URI | MongoDB connection string | Yes |
| JWT_SECRET | JWT signing secret | Yes |


## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Submit a pull request.

## License

This project is licensed under the MIT License. 