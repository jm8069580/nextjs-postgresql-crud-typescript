-- Create items table
CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_items_created_at ON items(created_at DESC);

-- Grant permissions to app user
GRANT ALL PRIVILEGES ON TABLE items TO tasksuser;
GRANT USAGE, SELECT ON SEQUENCE items_id_seq TO tasksuser;
