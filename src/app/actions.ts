'use server';

import sql from '@/lib/db';

export async function submitContactForm(formData: {
  name: string;
  restaurantName: string;
  phone: string;
  email: string;
}) {
  try {
    // Ensure table exists
    await sql`
      CREATE TABLE IF NOT EXISTS restaurant_contacts (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        restaurant_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        website_name TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Insert data
    await sql`
      INSERT INTO restaurant_contacts (name, restaurant_name, phone, email, website_name)
      VALUES (
        ${formData.name},
        ${formData.restaurantName},
        ${formData.phone},
        ${formData.email},
        'restaurant-pos'
      )
    `;

    return { success: true };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, error: 'Failed to submit form' };
  }
}
