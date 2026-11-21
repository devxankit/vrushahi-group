import mongoose from 'mongoose'
import { env } from '../config/env.js'
import User from '../models/User.js'
import { ensureDefaultContent } from '../services/contentBootstrap.service.js'

/**
 * Prepares a database for the website. Safe to run against production:
 *
 *  - creates the default admin ONLY if it doesn't exist (never resets a password)
 *  - creates missing site-content sections and fills missing fields
 *  - inserts the default divisions ONLY if the collection is empty
 *
 * Nothing an admin has saved is ever overwritten or deleted. Default values
 * live in src/content/.
 */
export async function seedDatabase() {
  try {
    await mongoose.connect(env.mongodbUri)
    console.log('🌱 Connected to MongoDB for seeding...')

    const existingAdmin = await User.findOne({ email: 'admin@vrushahi.com' })
    if (!existingAdmin) {
      await User.create({
        name: 'Vrushahi Admin',
        email: 'admin@vrushahi.com',
        password: 'Admin@123456',
        role: 'admin',
      })
      console.log('✅ Default admin created (admin@vrushahi.com / Admin@123456) — change this password.')
    } else {
      console.log('ℹ️ Admin user already exists — left unchanged.')
    }

    await ensureDefaultContent()
    console.log('🎉 Seeding complete.')
  } catch (error) {
    console.error('❌ Seeding error:', error)
  }
}

if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seedDatabase().then(() => mongoose.disconnect())
}
