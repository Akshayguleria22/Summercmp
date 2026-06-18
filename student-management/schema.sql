-- Create the database
CREATE DATABASE IF NOT EXISTS student_management_db;

-- Use the database
USE student_management_db;

-- Create the students table
CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    date_of_birth DATE,
    enrollment_date DATE,
    course VARCHAR(255)
);

-- Insert dummy data (Optional)
INSERT INTO students (first_name, last_name, email, date_of_birth, enrollment_date, course) VALUES 
('John', 'Doe', 'john.doe@example.com', '2000-05-15', '2023-09-01', 'Computer Science'),
('Jane', 'Smith', 'jane.smith@example.com', '1999-11-20', '2023-09-01', 'Mathematics');
