import pg from 'pg';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function setup() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooms (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      price_per_night INT NOT NULL,
      max_guests INT NOT NULL,
      size TEXT NOT NULL,
      description TEXT NOT NULL,
      amenities TEXT[] NOT NULL,
      image TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      room_id INT REFERENCES rooms(id) ON DELETE CASCADE,
      guest_name TEXT NOT NULL,
      check_in DATE NOT NULL,
      check_out DATE NOT NULL,
      total_price INT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  const { rows } = await pool.query('SELECT COUNT(*) FROM rooms');
  if (Number(rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO rooms (name, type, price_per_night, max_guests, size, description, amenities, image)
      VALUES
        ('Garden Courtyard King', 'Standard', 3200, 2, '34 m²', 'Sunlit retreat featuring warm teak finishes, organic linen bedding, and private access to the botanical courtyard.', ARRAY['High-Speed Wi-Fi', 'Rain Shower', 'Artisan Coffee', 'Smart TV'], 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'),
        ('Oceanfront Horizon Deluxe', 'Deluxe', 5400, 3, '48 m²', 'Floor-to-ceiling glass doors opening onto a private wrap-around terrace overlooking the sea at dusk.', ARRAY['Private Terrace', 'Complimentary Breakfast', 'Soaking Tub', 'Mini Bar'], 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'),
        ('Aurelia Presidential Villa', 'Suite', 9800, 5, '86 m²', 'Expansive two-room residence with separate lounge, limestone bath suite, and dedicated butler service.', ARRAY['2 Bedrooms', 'Private Lounge', 'Butler Service', 'Breakfast Included'], 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800');
    `);
  }

  console.log('Database tables created and seeded!');
  await pool.end();
}

setup().catch((err) => {
  console.error('Database setup failed:', err);
  process.exit(1);
});