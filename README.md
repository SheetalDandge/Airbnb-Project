# Wanderlust – Airbnb Clone

A full-stack property rental web application inspired by Airbnb. Wanderlust allows users to explore rental properties, create their own listings, and share reviews.

## Project Overview

Wanderlust is a web development project built using Node.js, Express.js, and MongoDB. It provides a platform where users can browse property listings, view property details, and manage their own listings after logging in.

The project focuses on implementing backend functionality, database operations, authentication, authorization, and server-side validation.

## Features

- **User Authentication:** User registration, login, and logout using Passport.js.
- **Property Listings:** Create, view, edit, and delete property listings.
- **Reviews:** Add and delete reviews for properties.
- **Authorization:** Restrict listing and review management to authorized users.
- **Form Validation:** Validate user input using Joi.
- **Database Management:** Store listings, users, and reviews in MongoDB.
- **Responsive UI:** User-friendly interface built with Bootstrap and CSS.
- **Error Handling:** Handle application errors using custom middleware.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- Bootstrap
- EJS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Joi

## Project Structure

```text
Airbnb-Project/
│
├── init/
│   ├── data.js
│   └── index.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── public/
│   ├── css/
│   └── js/
│
├── routes/
│   ├── listings.js
│   ├── reviews.js
│   └── user.js
│
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── views/
│   ├── includes/
│   ├── layout/
│   ├── listings/
│   └── users/
│
├── app.js
├── middleware.js
├── schema.js
├── package.json
└── README.md
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/SheetalDandge/Airbnb-Project.git
```

### 2. Navigate to the Project Folder

```bash
cd Airbnb-Project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is installed and running on your system.

The project uses the local MongoDB database:

```text
mongodb://127.0.0.1:27017/airbnb
```

### 5. Run the Application

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:8080
```

## Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack web application.
- Developing RESTful routes using Express.js.
- Performing CRUD operations with MongoDB and Mongoose.
- Implementing authentication and authorization.
- Handling form validation and application errors.
- Organizing a backend project using MVC-style structure.

## Author

**Sheetal Dandge**

GitHub: [SheetalDandge](https://github.com/SheetalDandge)


