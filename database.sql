
CREATE DATABASE land_litigation;

USE land_litigation;

CREATE TABLE cases (
id INT AUTO_INCREMENT PRIMARY KEY,
village VARCHAR(100),
survey_no VARCHAR(50),
case_no VARCHAR(50),
court VARCHAR(100),
status VARCHAR(50),
petitioner VARCHAR(100),
respondent VARCHAR(100)
);

INSERT INTO cases (village,survey_no,case_no,court,status,petitioner,respondent)
VALUES
('Kanchipuram','145/2','OS45/2022','District Court','Pending','Ramesh','Suresh'),
('Salem','55/3','CS12/2021','High Court','Closed','Arun','Kumar'),
('Chennai','22/1A','OS18/2023','City Civil Court','Pending','Lakshmi','Mani');
