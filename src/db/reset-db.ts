import 'dotenv/config'
import { db } from "./index"
import { sql } from "drizzle-orm"

const main = async () => {
    try {
        console.log('⚠️  WARNING: This will delete ALL tables in your database!')
        console.log('Dropping existing tables...')

        // Drop existing tables
        await db.execute(sql`DROP TABLE IF EXISTS tickets CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS customers CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS clients CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS projects CASCADE`)
        await db.execute(sql`DROP TABLE IF EXISTS __drizzle_migrations CASCADE`)

        console.log('✅ All tables dropped')
        console.log('Now run: npm run db:migrate && npm run db:seed')

        process.exit(0)
    } catch (error) {
        console.error('❌ Error resetting database:', error)
        process.exit(1)
    }
}

main()
