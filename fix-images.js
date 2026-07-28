const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.product.update({
    where: { id: "pantalon-oversize" },
    data: {
      imageUrl: "/images/products/1783957140189-jean.jpg",
      imagesArray: JSON.stringify(["/images/products/1783957140189-jean.jpg"]),
    },
  });
  await prisma.product.update({
    where: { id: "t-shirt-regular" },
    data: {
      imageUrl: "/images/products/1783957128191-t-shirt.jpg",
      imagesArray: JSON.stringify(["/images/products/1783957128191-t-shirt.jpg"]),
    },
  });
  await prisma.product.update({
    where: { id: "t-shirt-oversize" },
    data: {
      imageUrl: "/images/products/1783957188036-sh.jpg",
      imagesArray: JSON.stringify(["/images/products/1783957188036-sh.jpg"]),
    },
  });
  console.log("Updated all products with uploaded images");
  await prisma.$disconnect();
}
main();
