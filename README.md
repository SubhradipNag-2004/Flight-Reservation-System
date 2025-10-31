# My Fullstack Application

This project is a full-stack application built with React for the frontend and Java Servlets with JDBC for the backend. It connects to a MySQL database to perform CRUD operations.

## Project Structure

```
my-fullstack-app
├── backend
│   ├── src
│   │   ├── main
│   │   │   ├── java
│   │   │   │   └── com
│   │   │   │       └── example
│   │   │   │           ├── servlets
│   │   │   │           │   └── MyServlet.java
│   │   │   │           └── dao
│   │   │   │               └── MyDao.java
│   │   │   └── resources
│   │   │       └── application.properties
│   ├── pom.xml
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   │   └── App.jsx
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public
│   │   └── index.html
│   ├── package.json
│   └── README.md
└── README.md
```

## Backend Setup

1. Navigate to the `backend` directory.
2. Ensure you have Maven installed.
3. Update the `application.properties` file with your MySQL database connection details.
4. Build the project using Maven:
   ```
   mvn clean install
   ```
5. Run the application:
   ```
   mvn spring-boot:run
   ```

## Frontend Setup

1. Navigate to the `frontend` directory.
2. Ensure you have Node.js and npm installed.
3. Install the dependencies:
   ```
   npm install
   ```
4. Start the React application:
   ```
   npm start
   ```

## Usage

- The backend API can be accessed at `http://localhost:8080/api`.
- The frontend application will be available at `http://localhost:3000`.

## Contributing

Feel free to fork the repository and submit pull requests for any improvements or bug fixes.