import { PrismaClient } from '@prisma/client'
import { UserSeeder } from './seeders/UserSeeder'

const prisma = new PrismaClient()

async function main() {
  console.log('🚀 Starting database seeding...')
  
  const userSeeder = new UserSeeder(prisma)
  await userSeeder.run()
  
  console.log('🎉 Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  }) 