CREATE DATABASE IF NOT EXISTS Project 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE Project;

CREATE TABLE study_plans (
    id INT PRIMARY KEY AUTO_INCREMENT,
    plan_code CHAR(2) UNIQUE NOT NULL,
    name_eng VARCHAR(60) NOT NULL,
    name_th VARCHAR(100) NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE declared_plans (
    student_id CHAR(11) PRIMARY KEY,
    plan_id INT,
    status ENUM('DECLARED', 'CANCELLED') NOT NULL DEFAULT 'DECLARED',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (plan_id) REFERENCES study_plans(id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE semesters (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(6) UNIQUE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code CHAR(6) UNIQUE NOT NULL, 
    title VARCHAR(100) NOT NULL,
    credits INT NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE plan_core_courses (
    plan_id INT NOT NULL,
    course_id INT NOT NULL,
    PRIMARY KEY (plan_id, course_id),
    FOREIGN KEY (plan_id) REFERENCES study_plans(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE reservation_periods (
    id INT PRIMARY KEY AUTO_INCREMENT,
    semester_id INT NOT NULL,
    start_datetime DATETIME NOT NULL,
    end_datetime DATETIME NOT NULL,
    cumulative_credit_limit INT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (semester_id) REFERENCES semesters(id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS course_offerings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    semester_id INT NOT NULL,
    course_id INT NOT NULL,
    capacity INT NOT NULL,
    UNIQUE (semester_id, course_id), 
    FOREIGN KEY (semester_id) REFERENCES semesters(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE course_reservations (
    student_id CHAR(11) NOT NULL,
    course_offering_id INT NOT NULL,
    reserved_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id, course_offering_id),
    FOREIGN KEY (course_offering_id) REFERENCES course_offerings(id),
    FOREIGN KEY (student_id) REFERENCES declared_plans(student_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- INSERT DATA

INSERT INTO study_plans(plan_code,name_eng,name_th) 
VALUES 
("FE","Frontend Developer","นักพัฒนาฟรอนเอนด์"),
("BE","Backend Developer","นักพัฒนาแบ็กเอนด์"),
("FS","Full-Stack Developer","นักพัฒนาฟูลสแตก"),
("AI","AI Developer","นักพัฒนาปัญญาประดิษฐ์"),
("DS","Data Scientist","นักวิทยาการข้อมูล"),
("DA","Data Analyst","นักวิเคราะห์ข้อมูล"),
("DE","Data Engineer","วิศวกรข้อมูล"),
("DB","Database Administrator","ผู้ดูแลฐานข้อมูล"),
("UX","UX/UI Designer","นักออกแบบประสบการณ์ของผู้ใช้และส่วนต่อประสาน");

INSERT INTO declared_plans (student_id, plan_id, status, created_at, updated_at) 
VALUES 
('67130500140', 3, 'DECLARED', '2025-11-10 14:15:16', '2025-11-10 17:18:19'),
('67130500141', 4, 'DECLARED', '2025-11-10 15:59:59', '2025-11-10 15:59:59'),
('67130500148', 1, 'DECLARED', '2025-11-11 09:00:00', '2025-11-11 09:00:00'); 

INSERT INTO semesters (id, name, start_date, end_date) 
VALUES
(1, '2024S2', '2025-01-13', '2025-05-31'),
(2, '2025S1', '2025-08-04', '2025-12-13'),
(3, '2025S2', '2026-01-12', '2026-06-30'),
(4, '2026S1', '2026-08-10', '2026-12-12');

INSERT INTO courses (id, code, title, credits) 
VALUES
(1, 'INT220', 'UX Design', 3),
(2, 'INT221', 'UI Design', 3),
(3, 'INT222', 'UX/UI Measurement and Analysis', 3),
(4, 'INT240', 'Advanced Programming Concepts', 3),
(5, 'INT241', 'Data Structures and Algorithms', 3),
(6, 'INT242', 'Java Programming', 3),
(7, 'INT243', 'Python Programming', 3),
(8, 'INT250', 'CSS Framework', 3),
(9, 'INT251', 'Frontend Development Framework', 3),
(10, 'INT261', 'Backend Development Framework', 3),
(11, 'INT270', 'Mathematics for Artificial Intelligence', 3),
(12, 'INT271', 'Machine Learning', 3),
(13, 'INT272', 'Artificial Neural Networks and Deep Learning', 2),
(14, 'INT273', 'Generative Deep Learning', 1),
(15, 'INT282', 'Statistics for Data Science', 1),
(16, 'INT285', 'Advanced Data Visualization', 2),
(17, 'INT290', 'Advanced SQL', 1),
(18, 'INT291', 'Physical Database Concepts and Design', 1),
(19, 'INT292', 'Query Processing Concepts', 1),
(20, 'INT293', 'Transaction Processing', 1),
(21, 'INT294', 'Data Warehouse and OLAP', 2),
(22, 'INT295', 'Database Authentication and Authorization', 1),
(23, 'INT296', 'Big Data Architecture', 2),
(24, 'INT297', 'NoSQL Database', 2),
(25, 'INT300', 'Research Methodology', 3),
(26, 'INT301', 'Management Information Systems', 3),
(27, 'INT302', 'Information Technology Services Management', 3),
(28, 'INT310', 'Business Process Management', 3),
(29, 'INT311', 'Information Technology Entrepreneurship', 3),
(30, 'INT312', 'Enterprise Resource Planning Workshop', 3),
(31, 'INT313', 'Supply Chain Management Workshop', 3),
(32, 'INT330', 'DevOps: Principles and Practices', 3),
(33, 'INT331', 'Cloud Native Application Development', 3),
(34, 'INT332', 'Information Technology System Implementation', 3),
(35, 'INT333', 'Introduction to Blockchain', 3),
(36, 'INT334', 'Information Technology Infrastructure Management', 3),
(37, 'INT341', 'Software Project Management', 3),
(38, 'INT342', 'Distributed Software Development', 2),
(39, 'INT343', 'Hybrid Mobile Application Development Workshop', 3),
(40, 'INT344', 'Internet of Things Development', 3),
(41, 'INT370', 'Applied Natural Language Processing', 3),
(42, 'INT371', 'Applied Computer Vision', 3),
(43, 'INT380', 'Big Data Analytics', 2),
(44, 'INT381', 'Business Intelligence', 2),
(45, 'INT390', 'Database Programming Workshop', 3);

INSERT INTO plan_core_courses (plan_id, course_id) 
VALUES
(1,4), (1,5), (1,8), (1,9),
(2,4), (2,5), (2,6), (2,10),
(3,4), (3,5), (3,6), (3,8), (3,9), (3,10),
(4,5), (4,7), (4,11), (4,12), (4,13), (4,14), (4,41),
(5,7), (5,11), (5,12), (5,13), (5,15), (5,16), (5,24),
(6,7), (6,11), (6,12), (6,13), (6,15), (6,16),
(7,17), (7,18), (7,19), (7,20), (7,21), (7,22), (7,23), (7,24),
(8,17), (8,18), (8,19), (8,20), (8,21), (8,22),
(9,1), (9,2), (9,3);

INSERT INTO course_offerings (id, semester_id, course_id, capacity) 
VALUES
(1, 3, 1, 64),
(2, 3, 5, 128),
(3, 3, 6, 64),
(4, 3, 7, 64),
(5, 3, 8, 64),
(6, 3, 11, 70),
(7, 3, 15, 64),
(8, 3, 17, 64),
(9, 3, 18, 64),
(10, 3, 19, 64),
(11, 4, 2, 64),
(12, 4, 9, 64),
(13, 4, 10, 64),
(14, 4, 12, 64),
(15, 4, 13, 64),
(16, 4, 14, 64),
(17, 4, 20, 64),
(18, 4, 21, 64),
(19, 4, 22, 64);

INSERT INTO reservation_periods (id, semester_id, start_datetime, end_datetime, cumulative_credit_limit, is_active) VALUES
(1, 1, '2024-11-12 02:00:00', '2024-11-13 02:00:00', 3, TRUE),
(2, 1, '2024-11-14 03:00:00', '2025-03-15 10:30:00', 6, TRUE),
(3, 2, '2025-03-04 02:00:00', '2025-03-06 11:30:00', 3, TRUE),
(4, 2, '2025-03-10 02:00:00', '2025-03-13 11:30:00', 6, TRUE),
(5, 3, '2025-11-25 02:00:00', '2025-11-27 11:00:00', 9, TRUE),
(6, 3, '2025-12-02 02:00:00', '2025-12-24 11:00:00', 12, FALSE),
(7, 3, '2025-11-28 02:00:00', '2025-12-01 10:00:00', 12, TRUE),
(8, 4, '2026-03-04 02:00:00', '2026-03-06 11:30:00', 9, TRUE);

INSERT INTO course_reservations (student_id, course_offering_id, reserved_at) 
VALUES
('67130500140', 3, '2025-11-25 02:00:00'),
('67130500140', 2, '2025-11-25 02:00:01'),
('67130500148', 6, '2025-11-25 03:00:00'),
('67130500148', 3, '2025-11-25 03:00:01'),
('67130500148', 2, '2025-11-28 02:00:00');