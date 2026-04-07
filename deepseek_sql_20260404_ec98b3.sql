-- SEATSYNC DATABASE SCHEMA
-- For PostgreSQL / MySQL

-- Table 1: institutions (Tenant root)
CREATE TABLE institutions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    slug VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    fullName VARCHAR(200) NOT NULL,
    logo_url VARCHAR(255),
    timezone VARCHAR(50) DEFAULT 'Africa/Nairobi',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table 2: users
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_slug VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'rep', 'lecturer', 'admin') NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    reg_number VARCHAR(50) NULL,
    department VARCHAR(100) NULL,
    avatar_url VARCHAR(255) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_slug) REFERENCES institutions(slug) ON DELETE CASCADE
);

-- Table 3: venues
CREATE TABLE venues (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_slug VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    capacity INT NOT NULL,
    building VARCHAR(100) NOT NULL,
    floor VARCHAR(20),
    room_number VARCHAR(50),
    amenities JSON,  -- {"projector": true, "whiteboard": true, "ac": false}
    has_projector BOOLEAN DEFAULT FALSE,
    has_whiteboard BOOLEAN DEFAULT FALSE,
    has_ac BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_slug) REFERENCES institutions(slug) ON DELETE CASCADE,
    INDEX idx_venue_institution (institution_slug),
    INDEX idx_venue_capacity (capacity)
);

-- Table 4: bookings
CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    venue_id INT NOT NULL,
    institution_slug VARCHAR(50) NOT NULL,  -- Denormalized for performance
    purpose TEXT NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled', 'rejected') DEFAULT 'pending',
    recurrence_id VARCHAR(50) NULL,  -- For recurring bookings (group by)
    approved_by INT NULL,
    approved_at TIMESTAMP NULL,
    cancelled_by INT NULL,
    cancelled_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id),
    FOREIGN KEY (cancelled_by) REFERENCES users(id),
    INDEX idx_booking_date (date),
    INDEX idx_booking_venue_date (venue_id, date),
    INDEX idx_booking_status (status),
    INDEX idx_booking_institution (institution_slug),
    CONSTRAINT chk_time_order CHECK (end_time > start_time)
);

-- Table 5: messages
CREATE TABLE messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    booking_id INT NOT NULL,
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    INDEX idx_message_conversation (sender_id, receiver_id, booking_id),
    INDEX idx_message_booking (booking_id),
    INDEX idx_message_created (created_at)
);

-- Table 6: notifications (Bonus)
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    type ENUM('booking_confirmed', 'booking_cancelled', 'booking_pending', 'new_message', 'reminder') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    related_booking_id INT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (related_booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
    INDEX idx_notification_user (user_id, is_read)
);

-- Indexes for performance
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_institution ON users(institution_slug);
CREATE INDEX idx_venues_institution ON venues(institution_slug);
CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_venue ON bookings(venue_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);