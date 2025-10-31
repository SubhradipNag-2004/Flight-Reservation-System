-- MySQL Schema for Flight Reservation System
-- Engine/charset defaults
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS flight_reservation CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE flight_reservation;

-- Core tables used by the current codebase
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS passengers;
DROP TABLE IF EXISTS flights;

CREATE TABLE flights (
  id INT AUTO_INCREMENT PRIMARY KEY,
  flight_number VARCHAR(20) NOT NULL,
  origin VARCHAR(64) NOT NULL,
  destination VARCHAR(64) NOT NULL,
  departure_time DATETIME NOT NULL,
  arrival_time DATETIME NOT NULL,
  status VARCHAR(32) DEFAULT 'SCHEDULED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_flights_search (origin, destination, departure_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE passengers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_passengers_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  flight_id INT NOT NULL,
  passenger_id INT NOT NULL,
  seat_class VARCHAR(32) DEFAULT 'Economy',
  seat_number VARCHAR(10),
  status VARCHAR(32) DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_flight FOREIGN KEY (flight_id) REFERENCES flights(id) ON DELETE CASCADE,
  CONSTRAINT fk_bookings_passenger FOREIGN KEY (passenger_id) REFERENCES passengers(id) ON DELETE CASCADE,
  CONSTRAINT uq_flight_seat UNIQUE KEY (flight_id, seat_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Optional but recommended tables for production features
-- Store ATC/admin users with hashed passwords
DROP TABLE IF EXISTS atc_users;
CREATE TABLE atc_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(64) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('ATC','ADMIN') DEFAULT 'ATC',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login_at DATETIME NULL,
  UNIQUE KEY uq_atc_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Record payments for bookings (PaymentPage is mocked in UI now)
DROP TABLE IF EXISTS payments;
CREATE TABLE payments (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency CHAR(3) DEFAULT 'INR',
  provider VARCHAR(50) DEFAULT 'MOCK',
  provider_ref VARCHAR(128),
  status ENUM('PENDING','SUCCESS','FAILED','REFUNDED') DEFAULT 'SUCCESS',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  INDEX idx_payments_booking (booking_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Optional normalization for airports (not used directly in current code)
DROP TABLE IF EXISTS airports;
CREATE TABLE airports (
  code CHAR(3) PRIMARY KEY, -- IATA code
  name VARCHAR(128) NOT NULL,
  city VARCHAR(128) NOT NULL,
  country VARCHAR(128) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed data (sample)
INSERT INTO flights (flight_number, origin, destination, departure_time, arrival_time, status) VALUES
('AI101', 'DEL', 'BOM', '2025-11-01 08:00:00', '2025-11-01 10:10:00', 'SCHEDULED'),
('AI202', 'BOM', 'BLR', '2025-11-01 12:00:00', '2025-11-01 14:00:00', 'SCHEDULED'),
('AI303', 'BLR', 'DEL', '2025-11-02 09:30:00', '2025-11-02 12:00:00', 'SCHEDULED');

INSERT INTO passengers (name, email, phone) VALUES
('Alice Kumar', 'alice@example.com', '9999999999'),
('Bob Singh', 'bob@example.com', '8888888888');

INSERT INTO bookings (flight_id, passenger_id, seat_class, seat_number, status) VALUES
(1, 1, 'Economy', '12A', 'CONFIRMED'),
(2, 2, 'Business', '2C', 'CONFIRMED');

-- Sample ATC user (password hash placeholder for 'admin@123')
-- Generate a bcrypt hash externally and paste below for real use
INSERT INTO atc_users (username, password_hash, role) VALUES
('atcadmin', '$2a$10$replace_with_real_bcrypt_hash______________', 'ATC');

SET FOREIGN_KEY_CHECKS = 1;
