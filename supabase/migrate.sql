-- Migration script to add new columns to existing products table

-- Add new columns if they don't exist
DO $$ 
BEGIN
    -- Add images column
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'products' AND column_name = 'images'
    ) THEN
        ALTER TABLE products ADD COLUMN images jsonb DEFAULT '[]'::jsonb;
    END IF;

    -- Add sizes column
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'products' AND column_name = 'sizes'
    ) THEN
        ALTER TABLE products ADD COLUMN sizes jsonb DEFAULT '[]'::jsonb;
    END IF;

    -- Add tag column
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'products' AND column_name = 'tag'
    ) THEN
        ALTER TABLE products ADD COLUMN tag text;
    END IF;
END $$;

-- Update RLS policies (drop existing ones and recreate)
DROP POLICY IF EXISTS "Admin can insert products" ON products;
DROP POLICY IF EXISTS "Admin can update products" ON products;
DROP POLICY IF EXISTS "Admin can delete products" ON products;
DROP POLICY IF EXISTS "Users can create their own orders" ON orders;

-- Create new policies
CREATE POLICY "Admin can insert products" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin can update products" ON products FOR UPDATE USING (true);
CREATE POLICY "Admin can delete products" ON products FOR DELETE USING (true);
CREATE POLICY "Users can create their own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- Confirm changes
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'products' 
ORDER BY ordinal_position;
