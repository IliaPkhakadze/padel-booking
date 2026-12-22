CREATE TABLE IF NOT EXISTS courts (
    id             BIGSERIAL PRIMARY KEY,
    name           VARCHAR(255)   NOT NULL,
    location       VARCHAR(255)   NOT NULL,
    price_per_hour NUMERIC(10, 2) NOT NULL,
    description    VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS users (
    id       BIGSERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
    id               BIGSERIAL PRIMARY KEY,
    customer_name    VARCHAR(255) NOT NULL,
    customer_contact VARCHAR(255) NOT NULL,
    booking_date     DATE         NOT NULL,
    start_time       TIME         NOT NULL,
    duration_hours   INTEGER      NOT NULL,
    paid             BOOLEAN      NOT NULL DEFAULT FALSE,
    card_last4       VARCHAR(4),
    court_id         BIGINT       NOT NULL REFERENCES courts (id),
    user_id          BIGINT       REFERENCES users (id)
);

INSERT INTO courts (name, location, price_per_hour, description) VALUES
    ('Blue 1', 'Mziuri, Tbilisi', 60.00, 'Indoor court with glass walls and night lighting.'),
    ('Blue 2', 'Mziuri, Tbilisi', 60.00, 'Indoor court with glass walls and night lighting.'),
    ('Blue 3', 'Mziuri, Tbilisi', 60.00, 'Indoor court with glass walls and night lighting.'),
    ('Blue 4', 'Mziuri, Tbilisi', 60.00, 'Indoor court with glass walls and night lighting.'),
    ('Red 1', 'Mziuri, Tbilisi', 50.00, 'Open-air court surrounded by greenery.'),
    ('Red 2', 'Mziuri, Tbilisi', 50.00, 'Open-air court surrounded by greenery.'),
    ('Red 3', 'Mziuri, Tbilisi', 50.00, 'Open-air court surrounded by greenery.'),
    ('Red 4', 'Mziuri, Tbilisi', 50.00, 'Open-air court surrounded by greenery.');
