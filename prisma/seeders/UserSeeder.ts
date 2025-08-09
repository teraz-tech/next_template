import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

export class UserSeeder {
  private prisma: PrismaClient

  constructor(prisma: PrismaClient) {
    this.prisma = prisma
  }

  async run() {
    console.log('🌱 Seeding users...')

    const users = [
      {
        email: 'thn@teraz.tech',
        name: 'Thi Han Nyunt',
        password: '123thn098THN509',
        role: 'admin'
      },
    ]

    for (const userData of users) {
      try {
        const hashedPassword = await bcrypt.hash(userData.password, 12)
        
        const user = await this.prisma.user.upsert({
          where: { email: userData.email },
          update: {},
          create: {
            email: userData.email,
            name: userData.name,
            password: hashedPassword,
            role: userData.role,
          },
        })
        
        console.log(`✅ User created: ${user.email} (${user.role})`)
      } catch (error) {
        console.error(`❌ Error creating user ${userData.email}:`, error)
      }
    }

    console.log('✅ Users seeding completed!')
  }
} 