import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding...')

    const cust1 = await prisma.customer.create({
        data: { name: 'Andi', phone: '08123456789' },
    })
    const cust2 = await prisma.customer.create({
        data: { name: 'Budi', phone: '08198765432' },
    })
    const cust3 = await prisma.customer.create({
        data: { name: 'Citra', phone: '08112233445' },
    })
    console.log('Created 3 Customers')

    const rest1 = await prisma.restaurant.create({
        data: { name: 'Nasi Goreng 69', description: 'Enak banget', isOpen: true },
    })
    const rest2 = await prisma.restaurant.create({
        data: { name: 'Sate Khas Senayan', description: 'Sate Madura', isOpen: true },
    })
    const rest3 = await prisma.restaurant.create({
        data: { name: 'Warung Tutup', description: 'Gak pernah buka', isOpen: false },
    })
    console.log('Created 3 Restaurants')

    const createOrder = async (customerId: number, restaurantId: number, items: number) => {
        const totalMinutes = (items * 10) + 10;
        const eta = new Date(new Date().getTime() + totalMinutes * 60000); 

        return prisma.order.create({
            data: {
                customerId,
                restaurantId,
                itemsAmount: items,
                eta: eta
            }
        })
    }


    await createOrder(cust1.id, rest1.id, 2)
    await createOrder(cust1.id, rest2.id, 1)
    await createOrder(cust2.id, rest1.id, 5)
    await createOrder(cust3.id, rest2.id, 3)
    await createOrder(cust2.id, rest3.id, 1)

    console.log('Created 5 Orders')
    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (error : any) => {
        console.error(error)
        await prisma.$disconnect()
        process.exit(1)
    })
