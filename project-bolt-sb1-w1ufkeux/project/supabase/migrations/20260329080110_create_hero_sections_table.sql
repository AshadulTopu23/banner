/*
  # Hero Sections Database

  1. New Tables
    - `hero_sections`
      - `id` (uuid, primary key) - Unique identifier
      - `title` (text) - Hero section title
      - `category` (text) - Category (minimal, centered, split, gradient, etc.)
      - `html_code` (text) - The HTML/Tailwind code
      - `description` (text) - Brief description
      - `created_at` (timestamptz) - Creation timestamp

  2. Security
    - Enable RLS on `hero_sections` table
    - Add policy for public read access (anyone can view hero sections)
*/

CREATE TABLE IF NOT EXISTS hero_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  html_code text NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE hero_sections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read hero sections"
  ON hero_sections
  FOR SELECT
  TO anon
  USING (true);