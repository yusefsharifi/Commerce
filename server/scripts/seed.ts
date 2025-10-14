import prisma from "../prisma";
import bcrypt from "bcryptjs";

async function main() {
  // create categories
  const categories = ["همه", "کالای دیجیتال", "مد و پوشاک", "زیبایی و سلامت", "کتاب و فرهنگ", "ورزش و سفر"];
  for (const name of categories) {
    await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  }

  const catMap = Object.fromEntries((await prisma.category.findMany()).map((c) => [c.name, c.id]));

  // create products if none exist
  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        {
          title: "کفش ورزشی مردانه",
          description: "راحت، سبک و مناسب تمرین روزانه",
          price: 1899000,
          currency: "IRR",
          image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=60",
          rating: 4.6,
          badge: "جدید",
          categoryId: catMap["مد و پوشاک"],
        },
        {
          title: "هدفون بی‌سیم نویز کنسلینگ",
          description: "صدای شفاف، باس قوی و باتری قدرتمند",
          price: 4299000,
          currency: "IRR",
          image: "https://images.unsplash.com/photo-1518444397860-6a1d9f81d5ad?w=800&auto=format&fit=crop&q=60",
          rating: 4.8,
          badge: "ویژه",
          categoryId: catMap["کالای دیجیتال"],
        },
        {
          title: "ساعت هوشمند سلامت",
          description: "اندازه‌گیری ضربان قلب، پایش خواب و ورزش",
          price: 3199000,
          currency: "IRR",
          image: "https://images.unsplash.com/photo-1518444028785-8d3e0fa5ee36?w=800&auto=format&fit=crop&q=60",
          rating: 4.5,
          categoryId: catMap["کالای دیجیتال"],
        },
      ],
    });
  }

  // create admin user
  const adminUser = await prisma.user.findUnique({ where: { username: "admin" } });
  if (!adminUser) {
    const hash = await bcrypt.hash("admin123", 10);
    await prisma.user.create({ data: { username: "admin", password: hash, role: "admin" } });
    console.log("Created admin user: admin / admin123");
  } else {
    console.log("Admin user already exists");
  }

  // sample orders
  const ordersCount = await prisma.order.count();
  if(ordersCount === 0){
    await prisma.order.createMany({ data: [
      { total: 1899000, currency: 'IRR', status: 'paid' },
      { total: 4299000, currency: 'IRR', status: 'shipped' },
      { total: 3199000, currency: 'IRR', status: 'pending' }
    ]});
    console.log('Created sample orders');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
