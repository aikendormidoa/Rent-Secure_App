CREATE DATABASE rentsecure;

USE rentsecure;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    fullname VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(255)
);

CREATE TABLE alerts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    alert_type VARCHAR(100),
    alert_time VARCHAR(100)
);

CREATE TABLE emergency_contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    contact_name VARCHAR(100),
    contact_number VARCHAR(20)
);