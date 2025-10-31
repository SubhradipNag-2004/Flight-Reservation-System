# My Fullstack Application

This project is a full-stack application that utilizes React for the frontend and Java Servlets with JDBC for the backend. Below are the details for setting up and running both parts of the application.

## Frontend

The frontend is built using React. It is responsible for the user interface and communicates with the backend via HTTP requests.

### Getting Started

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd my-fullstack-app/frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

   The application will be available at `http://localhost:3000`.

### Folder Structure

- `src/`: Contains the source code for the React application.
  - `components/`: Contains React components.
  - `App.jsx`: The main application component.
  - `index.js`: The entry point of the React application.
- `public/`: Contains the static files.
  - `index.html`: The main HTML file for the application.
- `package.json`: Contains project metadata and dependencies.

## Backend

The backend is built using Java Servlets and connects to a MySQL database using JDBC. It handles data operations and serves API endpoints for the frontend.

### Getting Started

1. **Navigate to the backend directory:**
   ```
   cd my-fullstack-app/backend
   ```

2. **Build the project using Maven:**
   ```
   mvn clean install
   ```

3. **Run the application:**
   You can deploy the application on a servlet container like Apache Tomcat.

### Configuration

Make sure to configure the database connection details in `src/main/resources/application.properties`.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.