# Backend README

# My Fullstack App - Backend

This is the backend part of the My Fullstack App, which is built using Java Servlets, JDBC, and MySQL.

## Prerequisites

- Java Development Kit (JDK) 8 or higher
- Apache Maven
- MySQL Database

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd my-fullstack-app/backend
   ```

2. **Configure the database:**
   - Create a MySQL database and user.
   - Update the `src/main/resources/application.properties` file with your database connection details.

3. **Build the project:**
   ```
   mvn clean install
   ```

4. **Run the application:**
   - You can deploy the generated WAR file to a servlet container like Apache Tomcat.

## Usage

- The backend exposes RESTful APIs through the `MyServlet` class located in `src/main/java/com/example/servlets/MyServlet.java`.
- Database operations are handled by the `MyDao` class located in `src/main/java/com/example/dao/MyDao.java`.

## API Endpoints

- **GET /api/data**: Fetches data from the database.
- **POST /api/data**: Inserts new data into the database.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.