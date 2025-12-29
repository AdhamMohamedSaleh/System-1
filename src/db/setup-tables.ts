import 'dotenv/config'
import { db } from "./index"
import { sql } from "drizzle-orm"

const main = async () => {
    try {
        console.log('Creating tables directly...')

        // Create customers table
        await db.execute(sql`
            CREATE TABLE IF NOT EXISTS "customers" (
                "id" serial PRIMARY KEY NOT NULL,
                "first_name" varchar NOT NULL,
                "last_name" varchar NOT NULL,
                "email" varchar NOT NULL,
                "phone" varchar NOT NULL,
                "address1" varchar NOT NULL,
                "address2" varchar,
                "city" varchar NOT NULL,
                "state" varchar(2) NOT NULL,
                "zip" varchar(10) NOT NULL,
                "notes" text,
                "active" boolean DEFAULT true NOT NULL,
                "created_at" timestamp DEFAULT now() NOT NULL,
                "updated_at" timestamp DEFAULT now() NOT NULL,
                CONSTRAINT "customers_email_unique" UNIQUE("email"),
                CONSTRAINT "customers_phone_unique" UNIQUE("phone")
            )
        `)
        console.log('✅ Customers table created')

        // Create tickets table
        await db.execute(sql`
            CREATE TABLE IF NOT EXISTS "tickets" (
                "id" serial PRIMARY KEY NOT NULL,
                "customer_id" integer NOT NULL,
                "title" varchar NOT NULL,
                "description" text,
                "completed" boolean DEFAULT false NOT NULL,
                "tech" varchar DEFAULT 'unassigned' NOT NULL,
                "created_at" timestamp DEFAULT now() NOT NULL,
                "updated_at" timestamp DEFAULT now() NOT NULL
            )
        `)
        console.log('✅ Tickets table created')

        // Add foreign key constraint
        await db.execute(sql`
            DO $$ BEGIN
                ALTER TABLE "tickets" ADD CONSTRAINT "tickets_customer_id_customers_id_fk"
                FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id")
                ON DELETE no action ON UPDATE no action;
            EXCEPTION
                WHEN duplicate_object THEN null;
            END $$
        `)
        console.log('✅ Foreign key constraint added')

        console.log('✅ Database setup complete!')
        process.exit(0)
    } catch (error) {
        console.error('❌ Error setting up tables:', error)
        process.exit(1)
    }
}

main()
