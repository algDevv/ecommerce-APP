import { prisma } from "./index.ts";
import argon2 from "argon2";

async function main() {
  // -------------------------
  // 1. Users
  // -------------------------
  const hashedPassword = await argon2.hash("Password123!"); // hash commun pour les tests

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

  const user3 = await prisma.user.create({
    data: {
      email: "admin@admin.com",
      password: await argon2.hash('Azerty1234!'),
      role: "admin",
      firstname: "admin",
      lastname: "admin",
      phone: "0623335830",
      address: "1 Arc de Triomphe place de l'étoile",
      city: "Marseille",
      postcode: "13000",
      country: "France"
    }
  })

  // -------------------------
  // 2. Products
  // -------------------------
const oak = await prisma.product.create({
    data: {
      name: "Chêne",
      scientific_name: "Quercus robur",
      description: "Un grand arbre robuste, parfait pour les parcs et jardins.",
      price: 25.0,
      picture: "uploads/chene.jpg",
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
      picture: "uploads/erable.jpg",
      species: "Arbre",
      slug: "erable",
      planting_country: "Canada",
      stock: 15,
    },
  });

  const birch = await prisma.product.create({
    data: {
      name: "Bouleau",
      scientific_name: "Betula pendula",
      description: "Arbre élégant aux écorces blanches, idéal pour les jardins clairs.",
      price: 22.0,
      picture: "uploads/bouleau.jpg",
      species: "Arbre",
      slug: "bouleau",
      planting_country: "Suède",
      stock: 18,
    },
  });

  const pine = await prisma.product.create({
    data: {
      name: "Pin sylvestre",
      scientific_name: "Pinus sylvestris",
      description: "Conifère résistant aux climats froids, au feuillage persistant.",
      price: 28.0,
      picture: "uploads/pin-sylvestre.jpg",
      species: "Arbre",
      slug: "pin-sylvestre",
      planting_country: "Finlande",
      stock: 25,
    },
  });

  const cedar = await prisma.product.create({
    data: {
      name: "Cèdre du Liban",
      scientific_name: "Cedrus libani",
      description: "Arbre majestueux et symbole de longévité.",
      price: 40.0,
      picture: "uploads/cedre-liban.jpg",
      species: "Arbre",
      slug: "cedre-liban",
      planting_country: "Liban",
      stock: 10,
    },
  });

  const beech = await prisma.product.create({
    data: {
      name: "Hêtre commun",
      scientific_name: "Fagus sylvatica",
      description: "Grand arbre au feuillage dense, très présent dans les forêts européennes.",
      price: 27.0,
      picture: "uploads/hetre.jpg",
      species: "Arbre",
      slug: "hetre",
      planting_country: "Allemagne",
      stock: 19,
    },
  });

  const ash = await prisma.product.create({
    data: {
      name: "Frêne",
      scientific_name: "Fraxinus excelsior",
      description: "Arbre élancé à croissance rapide, apprécié pour son bois solide.",
      price: 23.0,
      picture: "uploads/frene.jpg",
      species: "Arbre",
      slug: "frene",
      planting_country: "France",
      stock: 22,
    },
  });

  const chestnut = await prisma.product.create({
    data: {
      name: "Châtaignier",
      scientific_name: "Castanea sativa",
      description: "Arbre fruitier produisant les célèbres châtaignes comestibles.",
      price: 35.0,
      picture: "uploads/chataignier.jpg",
      species: "Arbre",
      slug: "chataignier",
      planting_country: "Italie",
      stock: 14,
    },
  });

  const olive = await prisma.product.create({
    data: {
      name: "Olivier",
      scientific_name: "Olea europaea",
      description: "Arbre méditerranéen emblématique produisant des olives savoureuses.",
      price: 45.0,
      picture: "uploads/olivier.jpg",
      species: "Arbre",
      slug: "olivier",
      planting_country: "Espagne",
      stock: 12,
    },
  });

  const poplar = await prisma.product.create({
    data: {
      name: "Peuplier",
      scientific_name: "Populus nigra",
      description: "Arbre de croissance rapide souvent utilisé pour le reboisement.",
      price: 18.0,
      picture: "uploads/peuplier.jpg",
      species: "Arbre",
      slug: "peuplier",
      planting_country: "France",
      stock: 30,
    },
  });

  const walnut = await prisma.product.create({
    data: {
      name: "Noyer",
      scientific_name: "Juglans regia",
      description: "Arbre à bois précieux et fruits délicieux, les noix.",
      price: 38.0,
      picture: "uploads/noyer.jpg",
      species: "Arbre",
      slug: "noyer",
      planting_country: "Suisse",
      stock: 16,
    },
  });

  const fig = await prisma.product.create({
    data: {
      name: "Figuier",
      scientific_name: "Ficus carica",
      description: "Arbre fruitier méditerranéen produisant de savoureuses figues.",
      price: 32.0,
      picture: "uploads/figuier.jpg",
      species: "Arbre",
      slug: "figuier",
      planting_country: "Grèce",
      stock: 18,
    },
  });

  const palm = await prisma.product.create({
    data: {
      name: "Palmier dattier",
      scientific_name: "Phoenix dactylifera",
      description: "Arbre tropical produisant les fameuses dattes.",
      price: 50.0,
      picture: "uploads/palmier.jpg",
      species: "Arbre",
      slug: "palmier",
      planting_country: "Maroc",
      stock: 10,
    },
  });

  const linden = await prisma.product.create({
    data: {
      name: "Tilleul",
      scientific_name: "Tilia cordata",
      description: "Arbre à grandes feuilles, réputé pour ses fleurs apaisantes.",
      price: 26.0,
      picture: "uploads/tilleul.jpg",
      species: "Arbre",
      slug: "tilleul",
      planting_country: "France",
      stock: 20,
    },
  });

  const willow = await prisma.product.create({
    data: {
      name: "Saule pleureur",
      scientific_name: "Salix babylonica",
      description: "Arbre ornemental aux longues branches retombantes.",
      price: 33.0,
      picture: "uploads/saule-pleureur.jpg",
      species: "Arbre",
      slug: "saule-pleureur",
      planting_country: "Chine",
      stock: 12,
    },
  });

  const eucalyptus = await prisma.product.create({
    data: {
      name: "Eucalyptus",
      scientific_name: "Eucalyptus globulus",
      description: "Arbre aromatique originaire d’Australie, au feuillage argenté.",
      price: 37.0,
      picture: "uploads/eucalyptus.jpg",
      species: "Arbre",
      slug: "eucalyptus",
      planting_country: "Australie",
      stock: 14,
    },
  });

  const apple = await prisma.product.create({
    data: {
      name: "Pommier",
      scientific_name: "Malus domestica",
      description: "Arbre fruitier très populaire, produisant de délicieuses pommes.",
      price: 28.0,
      picture: "uploads/pommier.jpg",
      species: "Arbre",
      slug: "pommier",
      planting_country: "France",
      stock: 25,
    },
  });

  const pear = await prisma.product.create({
    data: {
      name: "Poirier",
      scientific_name: "Pyrus communis",
      description: "Arbre fruitier rustique produisant des poires juteuses.",
      price: 29.0,
      picture: "uploads/poirier.jpg",
      species: "Arbre",
      slug: "poirier",
      planting_country: "Belgique",
      stock: 23,
    },
  });

  const cherry = await prisma.product.create({
    data: {
      name: "Cerisier",
      scientific_name: "Prunus avium",
      description: "Arbre fruitier ornemental aux magnifiques fleurs printanières.",
      price: 31.0,
      picture: "uploads/cerisier.jpg",
      species: "Arbre",
      slug: "cerisier",
      planting_country: "Japon",
      stock: 20,
    },
  });

  const plum = await prisma.product.create({
    data: {
      name: "Prunier",
      scientific_name: "Prunus domestica",
      description: "Arbre fruitier produisant de savoureuses prunes.",
      price: 27.0,
      picture: "uploads/prunier.jpg",
      species: "Arbre",
      slug: "prunier",
      planting_country: "France",
      stock: 22,
    },
  });

  const magnolia = await prisma.product.create({
  data: {
    name: "Magnolia",
    scientific_name: "Magnolia grandiflora",
    description: "Arbre ornemental aux grandes fleurs parfumées.",
    price: 42.0,
    picture: "uploads/magnolia.jpg",
    species: "Arbre",
    slug: "magnolia",
    planting_country: "USA",
    stock: 12,
  },
});

const cypress = await prisma.product.create({
  data: {
    name: "Cyprès",
    scientific_name: "Cupressus sempervirens",
    description: "Conifère élancé, très utilisé dans les jardins méditerranéens.",
    price: 30.0,
    picture: "uploads/cypres.jpg",
    species: "Arbre",
    slug: "cypres",
    planting_country: "Italie",
    stock: 15,
  },
});

const sequoia = await prisma.product.create({
  data: {
    name: "Séquoia géant",
    scientific_name: "Sequoiadendron giganteum",
    description: "Arbre majestueux pouvant atteindre des hauteurs impressionnantes.",
    price: 60.0,
    picture: "uploads/sequoia.jpg",
    species: "Arbre",
    slug: "sequoia",
    planting_country: "USA",
    stock: 5,
  },
});

const hawthorn = await prisma.product.create({
  data: {
    name: "Aubépine",
    scientific_name: "Crataegus monogyna",
    description: "Petit arbre ou arbuste aux fleurs blanches et fruits rouges.",
    price: 20.0,
    picture: "uploads/aubepine.jpg",
    species: "Arbre",
    slug: "aubepine",
    planting_country: "France",
    stock: 18,
  },
});

const dogwood = await prisma.product.create({
  data: {
    name: "Cornouiller",
    scientific_name: "Cornus florida",
    description: "Arbre ornemental aux fleurs spectaculaires au printemps.",
    price: 35.0,
    picture: "uploads/cornouiller.jpg",
    species: "Arbre",
    slug: "cornouiller",
    planting_country: "USA",
    stock: 14,
  },
});

const ginkgo = await prisma.product.create({
  data: {
    name: "Ginkgo",
    scientific_name: "Ginkgo biloba",
    description: "Arbre résistant avec un feuillage unique en forme d’éventail.",
    price: 50.0,
    picture: "uploads/ginkgo.jpg",
    species: "Arbre",
    slug: "ginkgo",
    planting_country: "Chine",
    stock: 10,
  },
});

const hornbeam = await prisma.product.create({
  data: {
    name: "Charme",
    scientific_name: "Carpinus betulus",
    description: "Arbre robuste avec un bois dur, souvent utilisé en haies.",
    price: 24.0,
    picture: "uploads/charme.jpg",
    species: "Arbre",
    slug: "charme",
    planting_country: "France",
    stock: 20,
  },
});

const larch = await prisma.product.create({
  data: {
    name: "Mélèze",
    scientific_name: "Larix decidua",
    description: "Conifère caduc aux aiguilles qui deviennent dorées en automne.",
    price: 28.0,
    picture: "uploads/meleze.jpg",
    species: "Arbre",
    slug: "meleze",
    planting_country: "Suisse",
    stock: 17,
  },
});

const sycamore = await prisma.product.create({
  data: {
    name: "Platane",
    scientific_name: "Platanus × acerifolia",
    description: "Arbre ornemental aux grandes feuilles et écorce marbrée.",
    price: 32.0,
    picture: "uploads/platane.jpg",
    species: "Arbre",
    slug: "platane",
    planting_country: "France",
    stock: 15,
  },
});

const tamarind = await prisma.product.create({
  data: {
    name: "Tamarinier",
    scientific_name: "Tamarindus indica",
    description: "Arbre tropical produisant des fruits acidulés et sucrés.",
    price: 45.0,
    picture: "uploads/tamarinier.jpg",
    species: "Arbre",
    slug: "tamarinier",
    planting_country: "Inde",
    stock: 10,
  },
});

const kapok = await prisma.product.create({
  data: {
    name: "Fromager",
    scientific_name: "Ceiba pentandra",
    description: "Arbre tropical très imposant aux grandes fleurs blanches.",
    price: 55.0,
    picture: "uploads/fromager.jpg",
    species: "Arbre",
    slug: "fromager",
    planting_country: "Brésil",
    stock: 8,
  },
});

const jacaranda = await prisma.product.create({
  data: {
    name: "Jacaranda",
    scientific_name: "Jacaranda mimosifolia",
    description: "Arbre ornemental tropical aux fleurs violettes spectaculaires.",
    price: 38.0,
    picture: "uploads/jacaranda.jpg",
    species: "Arbre",
    slug: "jacaranda",
    planting_country: "Brésil",
    stock: 12,
  },
});

const bay = await prisma.product.create({
  data: {
    name: "Laurier noble",
    scientific_name: "Laurus nobilis",
    description: "Arbre méditerranéen aromatique, utilisé en cuisine.",
    price: 26.0,
    picture: "uploads/laurier.jpg",
    species: "Arbre",
    slug: "laurier",
    planting_country: "Grèce",
    stock: 20,
  },
});

const rowan = await prisma.product.create({
  data: {
    name: "Sorbier des oiseleurs",
    scientific_name: "Sorbus aucuparia",
    description: "Petit arbre aux fruits rouges appréciés des oiseaux.",
    price: 22.0,
    picture: "uploads/sorbier.jpg",
    species: "Arbre",
    slug: "sorbier",
    planting_country: "Norvège",
    stock: 18,
  },
});

const katsura = await prisma.product.create({
  data: {
    name: "Katsura",
    scientific_name: "Cercidiphyllum japonicum",
    description: "Arbre décoratif au feuillage parfumé et automnal coloré.",
    price: 40.0,
    picture: "uploads/katsura.jpg",
    species: "Arbre",
    slug: "katsura",
    planting_country: "Japon",
    stock: 10,
  },
});

const sweetgum = await prisma.product.create({
  data: {
    name: "Copalme d’Amérique",
    scientific_name: "Liquidambar styraciflua",
    description: "Arbre aux feuilles étoilées et couleurs d’automne vives.",
    price: 36.0,
    picture: "uploads/copalme.jpg",
    species: "Arbre",
    slug: "copalme",
    planting_country: "USA",
    stock: 12,
  },
});

const tulipTree = await prisma.product.create({
  data: {
    name: "Tulipier de Virginie",
    scientific_name: "Liriodendron tulipifera",
    description: "Grand arbre aux fleurs en forme de tulipe au printemps.",
    price: 48.0,
    picture: "uploads/tulipier.jpg",
    species: "Arbre",
    slug: "tulipier",
    planting_country: "USA",
    stock: 8,
  },
});

const mimosa = await prisma.product.create({
  data: {
    name: "Mimosa",
    scientific_name: "Acacia dealbata",
    description: "Arbre méditerranéen à fleurs jaunes parfumées en hiver.",
    price: 34.0,
    picture: "uploads/mimosa.jpg",
    species: "Arbre",
    slug: "mimosa",
    planting_country: "France",
    stock: 15,
  },
});

const paulownia = await prisma.product.create({
  data: {
    name: "Paulownia",
    scientific_name: "Paulownia tomentosa",
    description: "Arbre à croissance rapide avec de grandes fleurs violettes.",
    price: 42.0,
    picture: "uploads/paulownia.jpg",
    species: "Arbre",
    slug: "paulownia",
    planting_country: "Chine",
    stock: 10,
  },
});

const mulberry = await prisma.product.create({
  data: {
    name: "Mûrier",
    scientific_name: "Morus alba",
    description: "Arbre fruitier produisant des mûres sucrées et juteuses.",
    price: 28.0,
    picture: "uploads/murier.jpg",
    species: "Arbre",
    slug: "murier",
    planting_country: "Chine",
    stock: 20,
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
