import { prisma } from "./index.ts";
import argon2 from "argon2";

async function main() {
  // -------------------------
  // 1. Users
  // -------------------------
  const hashedPassword = await argon2.hash("password123"); // hash commun pour les tests

  const user1 = await prisma.user.create({
    data: {
      email: "alice@example.com",
      password: hashedPassword, // mot de passe hashé 🔒
      role: "user",
      firstname: "Alice",
      lastname: "Dupont",
      phone: "0601020304",
      address: "12 rue des fleurs",
      city: "Paris",
      postcode: "75001",
      country: "France",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "bob@example.com",
      password: hashedPassword, // mot de passe hashé 🔒
      role: "admin",
      firstname: "Bob",
      lastname: "Martin",
      phone: "0605060708",
      address: "34 avenue des champs",
      city: "Lyon",
      postcode: "69001",
      country: "France",
    },
  });

  // -------------------------
  // 2. Products
  // -------------------------
  const oak = await prisma.product.create({
    data: {
      name: "Chêne",
      scientific_name: "Quercus robur",
      description: "Un grand arbre robuste, parfait pour les parcs et jardins.",
      price: 25.0,
      picture: "chene.jpg",
      species: "Arbre",
      slug: "chene",
      planting_country: "France",
      stock: 20,
    },
  });

  const maple = await prisma.product.create({
    data: {
      name: "Érable",
      scientific_name: "Acer saccharum",
      description: "Arbre décoratif, célèbre pour ses feuilles rouges en automne.",
      price: 30.0,
      picture: "erable.jpg",
      species: "Arbre",
      slug: "erable",
      planting_country: "Canada",
      stock: 15,
    },
  });

  const lavender = await prisma.product.create({
    data: {
      name: "Lavande",
      scientific_name: "Lavandula angustifolia",
      description: "Plante aromatique pour le jardin ou la décoration.",
      price: 5.0,
      picture: "lavande.jpg",
      species: "Plante",
      slug: "lavande",
      planting_country: "France",
      stock: 50,
    },
  });

  console.log("✅ Seed terminé !");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
