import 'dotenv/config'
import { db } from "./index"
import { sql } from "drizzle-orm"

const main = async () => {
    try {
        console.log('Checking database tables...')

        // Check what tables exist
        const result = await db.execute(sql`
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
        `)

        console.log('Tables in database:', result.rows)

        // Check if drizzle migrations table exists
        const migrationsCheck = await db.execute(sql`
            SELECT * FROM information_schema.tables
            WHERE table_name = '__drizzle_migrations'
        `)

        console.log('Drizzle migrations table exists:', migrationsCheck.rows.length > 0)

    } catch (error) {
        console.error('Error checking tables:', error)
    }
    process.exit(0)
}

main()
