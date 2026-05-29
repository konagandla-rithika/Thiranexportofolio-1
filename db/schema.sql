-- MySQL schema for portfolio projects
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS projects (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  technologies VARCHAR(500),
  github VARCHAR(512),
  demo VARCHAR(512)
);

-- Sample seed data
INSERT INTO projects (title, description, technologies, github, demo) VALUES
('LinkLoop','Real-time chat application using React with localStorage persistence and notifications.','React, LocalStorage','https://github.com/yourusername/linkloop','https://your-demo-link'),
('Smart Attendance System','Face recognition attendance prototype using OpenCV and Flask.','Python, OpenCV, Flask','https://github.com/yourusername/smart-attendance','https://your-demo-link');
