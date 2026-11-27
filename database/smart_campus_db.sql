CREATE DATABASE IF NOT EXISTS smart_campus_db;
USE smart_campus_db;
SET FOREIGN_KEY_CHECKS=0;
DROP TABLE IF EXISTS cancellations;
DROP TABLE IF EXISTS usage_logs;
DROP TABLE IF EXISTS maintenance;
DROP TABLE IF EXISTS approvals;
DROP TABLE IF EXISTS booking_items;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS resources;
DROP TABLE IF EXISTS resource_types;
DROP TABLE IF EXISTS locations;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS departments;
SET FOREIGN_KEY_CHECKS=1;

CREATE TABLE departments (department_id INT AUTO_INCREMENT PRIMARY KEY, department_name VARCHAR(100) NOT NULL);
CREATE TABLE users (
 user_id INT AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(100) NOT NULL,
 email VARCHAR(120) NOT NULL UNIQUE, user_role ENUM('Student','Faculty','Admin') NOT NULL DEFAULT 'Student',
 department_id INT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(department_id) REFERENCES departments(department_id)
);
CREATE TABLE locations (location_id INT AUTO_INCREMENT PRIMARY KEY, location_name VARCHAR(100) NOT NULL, building VARCHAR(100));
CREATE TABLE resource_types (resource_type_id INT AUTO_INCREMENT PRIMARY KEY, type_name VARCHAR(80) NOT NULL);
CREATE TABLE resources (
 resource_id INT AUTO_INCREMENT PRIMARY KEY, resource_name VARCHAR(120) NOT NULL,
 resource_code VARCHAR(30) NOT NULL UNIQUE, resource_type_id INT, location_id INT,
 capacity INT DEFAULT 1, resource_status ENUM('Available','Unavailable','Maintenance') DEFAULT 'Available',
 FOREIGN KEY(resource_type_id) REFERENCES resource_types(resource_type_id),
 FOREIGN KEY(location_id) REFERENCES locations(location_id)
);
CREATE TABLE bookings (
 booking_id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, booking_date DATE NOT NULL,
 start_time TIME NOT NULL, end_time TIME NOT NULL,
 booking_status ENUM('Pending','Approved','Rejected','Cancelled') DEFAULT 'Pending',
 purpose VARCHAR(255) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES users(user_id)
);
CREATE TABLE booking_items (booking_item_id INT AUTO_INCREMENT PRIMARY KEY, booking_id INT NOT NULL, resource_id INT NOT NULL,
 FOREIGN KEY(booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE,
 FOREIGN KEY(resource_id) REFERENCES resources(resource_id)
);
CREATE TABLE approvals (approval_id INT AUTO_INCREMENT PRIMARY KEY, booking_id INT NOT NULL, approved_by INT,
 decision ENUM('Approved','Rejected') NOT NULL, remarks VARCHAR(255), decision_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(booking_id) REFERENCES bookings(booking_id), FOREIGN KEY(approved_by) REFERENCES users(user_id));
CREATE TABLE maintenance (maintenance_id INT AUTO_INCREMENT PRIMARY KEY, resource_id INT NOT NULL, issue_description VARCHAR(255), maintenance_status VARCHAR(40) DEFAULT 'Open', reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(resource_id) REFERENCES resources(resource_id));
CREATE TABLE usage_logs (log_id INT AUTO_INCREMENT PRIMARY KEY, booking_id INT NOT NULL, actual_start DATETIME, actual_end DATETIME, notes VARCHAR(255), FOREIGN KEY(booking_id) REFERENCES bookings(booking_id));
CREATE TABLE cancellations (cancellation_id INT AUTO_INCREMENT PRIMARY KEY, booking_id INT NOT NULL, cancelled_by INT, reason VARCHAR(255), cancelled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(booking_id) REFERENCES bookings(booking_id), FOREIGN KEY(cancelled_by) REFERENCES users(user_id));

INSERT INTO departments(department_name) VALUES ('Computer Science'),('Electronics'),('Mechanical'),('Management');
INSERT INTO users(full_name,email,user_role,department_id) VALUES
('Manshi Chaudhari','manshi@example.com','Student',1),
('Aarav Sharma','aarav@example.com','Student',1),
('Neha Verma','neha@example.com','Faculty',1),
('Riya Singh','riya@example.com','Student',2),
('Kabir Mehta','kabir@example.com','Student',3),
('Ananya Gupta','ananya@example.com','Faculty',2),
('Dev Patel','dev@example.com','Student',1),
('Ishita Rao','ishita@example.com','Student',4),
('Rahul Kumar','rahul@example.com','Admin',1),
('Priya Nair','priya@example.com','Faculty',3);
INSERT INTO locations(location_name,building) VALUES
('Computer Lab 1','Block A'),('Computer Lab 2','Block A'),('Innovation Lab','Block B'),('Seminar Hall','Block C'),('Library Study Room','Block D');
INSERT INTO resource_types(type_name) VALUES ('Computer Lab'),('Classroom'),('Seminar Hall'),('Equipment'),('Study Room');
INSERT INTO resources(resource_name,resource_code,resource_type_id,location_id,capacity,resource_status) VALUES
('Computer Lab 1','CL-101',1,1,40,'Available'),('Computer Lab 2','CL-102',1,2,35,'Available'),
('Innovation Lab','IL-201',1,3,25,'Available'),('Seminar Hall A','SH-301',3,4,100,'Available'),
('Seminar Hall B','SH-302',3,4,60,'Available'),('Study Room 1','SR-401',5,5,8,'Available'),
('Study Room 2','SR-402',5,5,8,'Available'),('Projector 1','EQ-501',4,4,1,'Available'),
('Projector 2','EQ-502',4,3,1,'Available'),('Physics Lab','PL-601',2,2,30,'Available'),
('Robotics Kit 1','RK-701',4,3,5,'Available'),('Design Studio','DS-801',2,3,20,'Available');

INSERT INTO bookings(user_id,booking_date,start_time,end_time,booking_status,purpose) VALUES
(1,'2026-12-01','09:00','11:00','Pending','DAA project discussion'),
(2,'2026-12-01','11:00','13:00','Approved','Web development practice'),
(3,'2026-12-02','10:00','12:00','Approved','Faculty meeting'),
(4,'2026-12-02','12:00','14:00','Pending','Group assignment'),
(5,'2026-12-03','09:00','10:00','Rejected','Robotics practice'),
(6,'2026-12-03','14:00','16:00','Approved','Research discussion'),
(7,'2026-12-04','10:00','12:00','Pending','DBMS lab work'),
(8,'2026-12-04','12:00','14:00','Approved','Presentation preparation'),
(9,'2026-12-05','09:00','11:00','Approved','Department review'),
(10,'2026-12-05','11:00','13:00','Pending','Project evaluation'),
(1,'2026-12-06','09:00','11:00','Pending','Coding practice'),
(2,'2026-12-06','11:00','13:00','Approved','Lab session'),
(3,'2026-12-07','10:00','12:00','Approved','Workshop'),
(4,'2026-12-07','12:00','14:00','Pending','Group study'),
(5,'2026-12-08','09:00','11:00','Approved','Prototype development'),
(6,'2026-12-08','11:00','13:00','Rejected','Seminar preparation'),
(7,'2026-12-09','10:00','12:00','Pending','Database practical'),
(8,'2026-12-09','12:00','14:00','Approved','Study session'),
(9,'2026-12-10','09:00','11:00','Approved','Admin meeting'),
(10,'2026-12-10','11:00','13:00','Pending','Faculty consultation'),
(1,'2026-12-11','09:00','11:00','Approved','Mini project'),
(2,'2026-12-11','11:00','13:00','Pending','React practice'),
(3,'2026-12-12','10:00','12:00','Approved','Planning meeting'),
(4,'2026-12-12','12:00','14:00','Pending','Assignment work'),
(5,'2026-12-13','09:00','11:00','Approved','Lab experiment'),
(6,'2026-12-13','11:00','13:00','Pending','Research work'),
(7,'2026-12-14','10:00','12:00','Rejected','Extra practice'),
(8,'2026-12-14','12:00','14:00','Approved','Study group'),
(9,'2026-12-15','09:00','11:00','Pending','Resource audit'),
(10,'2026-12-15','11:00','13:00','Approved','Course planning'),
(1,'2026-12-16','09:00','11:00','Pending','Capstone project'),
(2,'2026-12-16','11:00','13:00','Approved','Programming lab'),
(3,'2026-12-17','10:00','12:00','Pending','Meeting'),
(4,'2026-12-17','12:00','14:00','Approved','Team discussion'),
(5,'2026-12-18','09:00','11:00','Pending','CAD practice'),
(6,'2026-12-18','11:00','13:00','Approved','Seminar'),
(7,'2026-12-19','10:00','12:00','Pending','SQL practice'),
(8,'2026-12-19','12:00','14:00','Approved','Library study'),
(9,'2026-12-20','09:00','11:00','Pending','System review'),
(10,'2026-12-20','11:00','13:00','Approved','Faculty work'),
(1,'2026-12-21','09:00','11:00','Pending','Final project'),
(2,'2026-12-21','11:00','13:00','Approved','Lab work'),
(3,'2026-12-22','10:00','12:00','Pending','Research review'),
(4,'2026-12-22','12:00','14:00','Approved','Presentation'),
(5,'2026-12-23','09:00','11:00','Pending','Equipment testing'),
(6,'2026-12-23','11:00','13:00','Approved','Workshop');

INSERT INTO booking_items(booking_id,resource_id)
SELECT booking_id, ((booking_id-1) MOD 12)+1 FROM bookings;
INSERT INTO approvals(booking_id,approved_by,decision,remarks)
SELECT booking_id, 9, booking_status, 'Sample decision'
FROM bookings WHERE booking_status IN ('Approved','Rejected');
INSERT INTO maintenance(resource_id,issue_description,maintenance_status) VALUES (8,'HDMI cable inspection','Open');
