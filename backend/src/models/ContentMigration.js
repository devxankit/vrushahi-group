import mongoose from 'mongoose'

/**
 * Records one-time content migrations that have already run, so each runs at
 * most once per database — even if an admin later undoes what it did.
 */
const contentMigrationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
)

export default mongoose.model('ContentMigration', contentMigrationSchema)
