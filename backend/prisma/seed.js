const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
    const saltRounds = 10;

    // Create Admin
    const adminPassword = await bcrypt.hash('admin123', saltRounds);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Admin User',
            password: adminPassword,
            role: 'admin',
        },
    });

    // Create Regular User
    const userPassword = await bcrypt.hash('user123', saltRounds);
    const user = await prisma.user.upsert({
        where: { email: 'user@example.com' },
        update: {},
        create: {
            email: 'user@example.com',
            name: 'Regular User',
            password: userPassword,
            role: 'user',
        },
    });

    // Create Tasks for Admin
    await prisma.task.createMany({
        data: [
            { title: 'Setup Server', description: 'Initialize Express and Prisma', status: 'completed', userId: admin.id },
            { title: 'Configure RBAC', description: 'Implement middleware for roles', status: 'in-progress', userId: admin.id },
        ],
    });

    // Create Tasks for User
    await prisma.task.createMany({
        data: [
            { title: 'Review Documentation', description: 'Read the project README', status: 'pending', userId: user.id },
            { title: 'Test UI', description: 'Login and create a task', status: 'pending', userId: user.id },
        ],
    });

    console.log('Database seeded successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
