import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const brandsWithModels: Array<{
  slug: string;
  nameNl: string;
  nameEn: string;
  models: Array<{ slug: string; nameNl: string; nameEn: string; bodyType?: string }>;
}> = [
  {
    slug: "audi",
    nameNl: "Audi",
    nameEn: "Audi",
    models: [
      { slug: "a1", nameNl: "A1", nameEn: "A1", bodyType: "hatchback" },
      { slug: "a3", nameNl: "A3", nameEn: "A3", bodyType: "hatchback" },
      { slug: "a4", nameNl: "A4", nameEn: "A4", bodyType: "sedan" },
      { slug: "a5", nameNl: "A5", nameEn: "A5", bodyType: "coupe" },
      { slug: "a6", nameNl: "A6", nameEn: "A6", bodyType: "sedan" },
      { slug: "q2", nameNl: "Q2", nameEn: "Q2", bodyType: "suv" },
      { slug: "q3", nameNl: "Q3", nameEn: "Q3", bodyType: "suv" },
      { slug: "q5", nameNl: "Q5", nameEn: "Q5", bodyType: "suv" },
      { slug: "e-tron", nameNl: "e-tron", nameEn: "e-tron", bodyType: "suv" },
    ],
  },
  {
    slug: "bmw",
    nameNl: "BMW",
    nameEn: "BMW",
    models: [
      { slug: "1-serie", nameNl: "1-serie", nameEn: "1 Series", bodyType: "hatchback" },
      { slug: "2-serie", nameNl: "2-serie", nameEn: "2 Series", bodyType: "coupe" },
      { slug: "3-serie", nameNl: "3-serie", nameEn: "3 Series", bodyType: "sedan" },
      { slug: "4-serie", nameNl: "4-serie", nameEn: "4 Series", bodyType: "coupe" },
      { slug: "5-serie", nameNl: "5-serie", nameEn: "5 Series", bodyType: "sedan" },
      { slug: "i3", nameNl: "i3", nameEn: "i3", bodyType: "hatchback" },
      { slug: "i4", nameNl: "i4", nameEn: "i4", bodyType: "sedan" },
      { slug: "x1", nameNl: "X1", nameEn: "X1", bodyType: "suv" },
      { slug: "x3", nameNl: "X3", nameEn: "X3", bodyType: "suv" },
      { slug: "x5", nameNl: "X5", nameEn: "X5", bodyType: "suv" },
    ],
  },
  {
    slug: "bugatti",
    nameNl: "Bugatti",
    nameEn: "Bugatti",
    models: [
      { slug: "tourbillon", nameNl: "Tourbillon", nameEn: "Tourbillon", bodyType: "coupe" },
      { slug: "brouillard", nameNl: "Brouillard", nameEn: "Brouillard", bodyType: "coupe" },
      { slug: "chiron", nameNl: "Chiron", nameEn: "Chiron", bodyType: "coupe" },
      { slug: "divo", nameNl: "Divo", nameEn: "Divo", bodyType: "coupe" },
      { slug: "centodieci", nameNl: "Centodieci", nameEn: "Centodieci", bodyType: "coupe" },
      { slug: "la-voiture-noire", nameNl: "La Voiture Noire", nameEn: "La Voiture Noire", bodyType: "coupe" },
      { slug: "veyron", nameNl: "Veyron", nameEn: "Veyron", bodyType: "coupe" },
      { slug: "eb110-super-sport", nameNl: "EB110 Super Sport", nameEn: "EB110 Super Sport", bodyType: "coupe" },
      { slug: "w16-mistral", nameNl: "W16 Mistral", nameEn: "W16 Mistral", bodyType: "cabrio" },
      { slug: "veyron-grand-sport", nameNl: "Veyron Grand Sport", nameEn: "Veyron Grand Sport", bodyType: "cabrio" },
    ],
  },
  {
    slug: "ford",
    nameNl: "Ford",
    nameEn: "Ford",
    models: [
      { slug: "fiesta", nameNl: "Fiesta", nameEn: "Fiesta", bodyType: "hatchback" },
      { slug: "focus", nameNl: "Focus", nameEn: "Focus", bodyType: "hatchback" },
      { slug: "puma", nameNl: "Puma", nameEn: "Puma", bodyType: "suv" },
      { slug: "kuga", nameNl: "Kuga", nameEn: "Kuga", bodyType: "suv" },
      { slug: "mustang", nameNl: "Mustang", nameEn: "Mustang", bodyType: "coupe" },
      { slug: "mondeo", nameNl: "Mondeo", nameEn: "Mondeo", bodyType: "sedan" },
    ],
  },
  {
    slug: "mercedes-benz",
    nameNl: "Mercedes-Benz",
    nameEn: "Mercedes-Benz",
    models: [
      { slug: "a-klasse", nameNl: "A-klasse", nameEn: "A-Class", bodyType: "hatchback" },
      { slug: "b-klasse", nameNl: "B-klasse", nameEn: "B-Class", bodyType: "hatchback" },
      { slug: "c-klasse", nameNl: "C-klasse", nameEn: "C-Class", bodyType: "sedan" },
      { slug: "e-klasse", nameNl: "E-klasse", nameEn: "E-Class", bodyType: "sedan" },
      { slug: "s-klasse", nameNl: "S-klasse", nameEn: "S-Class", bodyType: "sedan" },
      { slug: "gla", nameNl: "GLA", nameEn: "GLA", bodyType: "suv" },
      { slug: "glc", nameNl: "GLC", nameEn: "GLC", bodyType: "suv" },
      { slug: "gle", nameNl: "GLE", nameEn: "GLE", bodyType: "suv" },
    ],
  },
  {
    slug: "peugeot",
    nameNl: "Peugeot",
    nameEn: "Peugeot",
    models: [
      { slug: "208", nameNl: "208", nameEn: "208", bodyType: "hatchback" },
      { slug: "308", nameNl: "308", nameEn: "308", bodyType: "hatchback" },
      { slug: "408", nameNl: "408", nameEn: "408", bodyType: "sedan" },
      { slug: "508", nameNl: "508", nameEn: "508", bodyType: "sedan" },
      { slug: "2008", nameNl: "2008", nameEn: "2008", bodyType: "suv" },
      { slug: "3008", nameNl: "3008", nameEn: "3008", bodyType: "suv" },
      { slug: "5008", nameNl: "5008", nameEn: "5008", bodyType: "suv" },
    ],
  },
  {
    slug: "citroen",
    nameNl: "Citroën",
    nameEn: "Citroën",
    models: [
      { slug: "c3", nameNl: "C3", nameEn: "C3", bodyType: "hatchback" },
      { slug: "c4", nameNl: "C4", nameEn: "C4", bodyType: "hatchback" },
      { slug: "c5-aircross", nameNl: "C5 Aircross", nameEn: "C5 Aircross", bodyType: "suv" },
      { slug: "berlingo", nameNl: "Berlingo", nameEn: "Berlingo", bodyType: "mpv" },
      { slug: "ami", nameNl: "Ami", nameEn: "Ami", bodyType: "hatchback" },
    ],
  },
  {
    slug: "volkswagen",
    nameNl: "Volkswagen",
    nameEn: "Volkswagen",
    models: [
      { slug: "polo", nameNl: "Polo", nameEn: "Polo", bodyType: "hatchback" },
      { slug: "golf", nameNl: "Golf", nameEn: "Golf", bodyType: "hatchback" },
      { slug: "passat", nameNl: "Passat", nameEn: "Passat", bodyType: "sedan" },
      { slug: "tiguan", nameNl: "Tiguan", nameEn: "Tiguan", bodyType: "suv" },
      { slug: "t-roc", nameNl: "T-Roc", nameEn: "T-Roc", bodyType: "suv" },
      { slug: "id3", nameNl: "ID.3", nameEn: "ID.3", bodyType: "hatchback" },
      { slug: "id4", nameNl: "ID.4", nameEn: "ID.4", bodyType: "suv" },
    ],
  },
  {
    slug: "opel",
    nameNl: "Opel",
    nameEn: "Opel",
    models: [
      { slug: "corsa", nameNl: "Corsa", nameEn: "Corsa", bodyType: "hatchback" },
      { slug: "astra", nameNl: "Astra", nameEn: "Astra", bodyType: "hatchback" },
      { slug: "insignia", nameNl: "Insignia", nameEn: "Insignia", bodyType: "sedan" },
      { slug: "mokka", nameNl: "Mokka", nameEn: "Mokka", bodyType: "suv" },
      { slug: "crossland", nameNl: "Crossland", nameEn: "Crossland", bodyType: "suv" },
    ],
  },
  {
    slug: "renault",
    nameNl: "Renault",
    nameEn: "Renault",
    models: [
      { slug: "clio", nameNl: "Clio", nameEn: "Clio", bodyType: "hatchback" },
      { slug: "megane", nameNl: "Megane", nameEn: "Megane", bodyType: "hatchback" },
      { slug: "captur", nameNl: "Captur", nameEn: "Captur", bodyType: "suv" },
      { slug: "kadjar", nameNl: "Kadjar", nameEn: "Kadjar", bodyType: "suv" },
      { slug: "zoe", nameNl: "Zoe", nameEn: "Zoe", bodyType: "hatchback" },
    ],
  },
  {
    slug: "xpeng",
    nameNl: "XPENG",
    nameEn: "XPENG",
    models: [
      { slug: "g6", nameNl: "G6", nameEn: "G6", bodyType: "suv" },
      { slug: "g9", nameNl: "G9", nameEn: "G9", bodyType: "suv" },
      { slug: "p7-plus", nameNl: "P7+", nameEn: "P7+", bodyType: "sedan" },
    ],
  },
  {
    slug: "alpine",
    nameNl: "Alpine",
    nameEn: "Alpine",
    models: [
      { slug: "a110", nameNl: "A110", nameEn: "A110", bodyType: "coupe" },
      { slug: "a290", nameNl: "A290", nameEn: "A290", bodyType: "hatchback" },
      { slug: "a390", nameNl: "A390", nameEn: "A390", bodyType: "suv" },
    ],
  },
  {
    slug: "alfa-romeo",
    nameNl: "Alfa Romeo",
    nameEn: "Alfa Romeo",
    models: [
      { slug: "4c", nameNl: "4C", nameEn: "4C", bodyType: "coupe" },
      { slug: "12c", nameNl: "12C", nameEn: "12C", bodyType: "sedan" },
      { slug: "147", nameNl: "147", nameEn: "147", bodyType: "hatchback" },
      { slug: "156", nameNl: "156", nameEn: "156", bodyType: "sedan" },
      { slug: "giulia", nameNl: "Giulia", nameEn: "Giulia", bodyType: "sedan" },
      { slug: "giulietta", nameNl: "Giulietta", nameEn: "Giulietta", bodyType: "hatchback" },
      { slug: "gt", nameNl: "GT", nameEn: "GT", bodyType: "coupe" },
      { slug: "mito", nameNl: "MiTo", nameEn: "MiTo", bodyType: "hatchback" },
      { slug: "spider", nameNl: "Spider", nameEn: "Spider", bodyType: "cabrio" },
      { slug: "stelvio", nameNl: "Stelvio", nameEn: "Stelvio", bodyType: "suv" },
      { slug: "tipo", nameNl: "Tipo", nameEn: "Tipo", bodyType: "hatchback" },
      { slug: "tonale", nameNl: "Tonale", nameEn: "Tonale", bodyType: "suv" },
    ],
  },
  {
    slug: "cupra",
    nameNl: "Cupra",
    nameEn: "Cupra",
    models: [
      { slug: "ateca", nameNl: "Ateca", nameEn: "Ateca", bodyType: "suv" },
      { slug: "born", nameNl: "Born", nameEn: "Born", bodyType: "hatchback" },
      { slug: "raval", nameNl: "Raval", nameEn: "Raval", bodyType: "hatchback" },
      { slug: "formentor", nameNl: "Formentor", nameEn: "Formentor", bodyType: "suv" },
      { slug: "leon", nameNl: "Leon", nameEn: "Leon", bodyType: "hatchback" },
      { slug: "tarramar", nameNl: "Tarramar", nameEn: "Tarramar", bodyType: "suv" },
      { slug: "tavascan", nameNl: "Tavascan", nameEn: "Tavascan", bodyType: "suv" },
    ],
  },
  {
    slug: "dacia",
    nameNl: "Dacia",
    nameEn: "Dacia",
    models: [
      { slug: "sandero", nameNl: "Sandero", nameEn: "Sandero", bodyType: "hatchback" },
      { slug: "duster", nameNl: "Duster", nameEn: "Duster", bodyType: "suv" },
      { slug: "logan", nameNl: "Logan", nameEn: "Logan", bodyType: "sedan" },
      { slug: "spring", nameNl: "Spring", nameEn: "Spring", bodyType: "hatchback" },
      { slug: "jogger", nameNl: "Jogger", nameEn: "Jogger", bodyType: "mpv" },
    ],
  },
  {
    slug: "ferrari",
    nameNl: "Ferrari",
    nameEn: "Ferrari",
    models: [
      { slug: "roma", nameNl: "Roma", nameEn: "Roma", bodyType: "coupe" },
      { slug: "purosangue", nameNl: "Puro Sangue", nameEn: "Purosangue", bodyType: "suv" },
      { slug: "sf90", nameNl: "SF90", nameEn: "SF90", bodyType: "coupe" },
      { slug: "296-gtb", nameNl: "296 GTB", nameEn: "296 GTB", bodyType: "coupe" },
      { slug: "f8", nameNl: "F8", nameEn: "F8", bodyType: "coupe" },
      { slug: "portofino", nameNl: "Portofino", nameEn: "Portofino", bodyType: "cabrio" },
      { slug: "488", nameNl: "488", nameEn: "488", bodyType: "coupe" },
      { slug: "f40", nameNl: "F40", nameEn: "F40", bodyType: "coupe" },
    ],
  },
  {
    slug: "fiat",
    nameNl: "Fiat",
    nameEn: "Fiat",
    models: [
      { slug: "500", nameNl: "500", nameEn: "500", bodyType: "hatchback" },
      { slug: "panda", nameNl: "Panda", nameEn: "Panda", bodyType: "hatchback" },
      { slug: "tipo", nameNl: "Tipo", nameEn: "Tipo", bodyType: "hatchback" },
      { slug: "500x", nameNl: "500X", nameEn: "500X", bodyType: "suv" },
    ],
  },
  {
    slug: "honda",
    nameNl: "Honda",
    nameEn: "Honda",
    models: [
      { slug: "civic", nameNl: "Civic", nameEn: "Civic", bodyType: "hatchback" },
      { slug: "jazz", nameNl: "Jazz", nameEn: "Jazz", bodyType: "hatchback" },
      { slug: "hr-v", nameNl: "HR-V", nameEn: "HR-V", bodyType: "suv" },
      { slug: "cr-v", nameNl: "CR-V", nameEn: "CR-V", bodyType: "suv" },
      { slug: "accord", nameNl: "Accord", nameEn: "Accord", bodyType: "sedan" },
      { slug: "nsx", nameNl: "NSX", nameEn: "NSX", bodyType: "coupe" },
    ],
  },
  {
    slug: "hyundai",
    nameNl: "Hyundai",
    nameEn: "Hyundai",
    models: [
      { slug: "i20", nameNl: "i20", nameEn: "i20", bodyType: "hatchback" },
      { slug: "i30", nameNl: "i30", nameEn: "i30", bodyType: "hatchback" },
      { slug: "tucson", nameNl: "Tucson", nameEn: "Tucson", bodyType: "suv" },
      { slug: "kona", nameNl: "Kona", nameEn: "Kona", bodyType: "suv" },
      { slug: "ioniq-5", nameNl: "Ioniq 5", nameEn: "Ioniq 5", bodyType: "suv" },
      { slug: "ioniq-6", nameNl: "Ioniq 6", nameEn: "Ioniq 6", bodyType: "sedan" },
    ],
  },
  {
    slug: "jaecoo",
    nameNl: "Jaecoo",
    nameEn: "Jaecoo",
    models: [
      { slug: "j7", nameNl: "J7", nameEn: "J7", bodyType: "suv" },
      { slug: "j8", nameNl: "J8", nameEn: "J8", bodyType: "suv" },
    ],
  },
  {
    slug: "jaguar",
    nameNl: "Jaguar",
    nameEn: "Jaguar",
    models: [
      { slug: "f-pace", nameNl: "F-Pace", nameEn: "F-Pace", bodyType: "suv" },
      { slug: "e-pace", nameNl: "E-Pace", nameEn: "E-Pace", bodyType: "suv" },
      { slug: "i-pace", nameNl: "I-Pace", nameEn: "I-Pace", bodyType: "suv" },
      { slug: "xe", nameNl: "XE", nameEn: "XE", bodyType: "sedan" },
      { slug: "xf", nameNl: "XF", nameEn: "XF", bodyType: "sedan" },
      { slug: "f-type", nameNl: "F-Type", nameEn: "F-Type", bodyType: "coupe" },
    ],
  },
  {
    slug: "jeep",
    nameNl: "Jeep",
    nameEn: "Jeep",
    models: [
      { slug: "wrangler", nameNl: "Wrangler", nameEn: "Wrangler", bodyType: "suv" },
      { slug: "renegade", nameNl: "Renegade", nameEn: "Renegade", bodyType: "suv" },
      { slug: "compass", nameNl: "Compass", nameEn: "Compass", bodyType: "suv" },
      { slug: "grand-cherokee", nameNl: "Grand Cherokee", nameEn: "Grand Cherokee", bodyType: "suv" },
    ],
  },
  {
    slug: "kia",
    nameNl: "Kia",
    nameEn: "Kia",
    models: [
      { slug: "picanto", nameNl: "Picanto", nameEn: "Picanto", bodyType: "hatchback" },
      { slug: "rio", nameNl: "Rio", nameEn: "Rio", bodyType: "hatchback" },
      { slug: "ceed", nameNl: "Ceed", nameEn: "Ceed", bodyType: "hatchback" },
      { slug: "sportage", nameNl: "Sportage", nameEn: "Sportage", bodyType: "suv" },
      { slug: "niro", nameNl: "Niro", nameEn: "Niro", bodyType: "suv" },
      { slug: "ev6", nameNl: "EV6", nameEn: "EV6", bodyType: "suv" },
    ],
  },
  {
    slug: "koenigsegg",
    nameNl: "Koenigsegg",
    nameEn: "Koenigsegg",
    models: [
      { slug: "gemera", nameNl: "Gemera", nameEn: "Gemera", bodyType: "sedan" },
      { slug: "regera", nameNl: "Regera", nameEn: "Regera", bodyType: "coupe" },
      { slug: "jesko", nameNl: "Jesko", nameEn: "Jesko", bodyType: "coupe" },
    ],
  },
  {
    slug: "lamborghini",
    nameNl: "Lamborghini",
    nameEn: "Lamborghini",
    models: [
      { slug: "urus", nameNl: "Urus", nameEn: "Urus", bodyType: "suv" },
      { slug: "huracan", nameNl: "Huracan", nameEn: "Huracan", bodyType: "coupe" },
      { slug: "revuelto", nameNl: "Revuelto", nameEn: "Revuelto", bodyType: "coupe" },
      { slug: "aventador", nameNl: "Aventador", nameEn: "Aventador", bodyType: "coupe" },
    ],
  },
  {
    slug: "lotus",
    nameNl: "Lotus",
    nameEn: "Lotus",
    models: [
      { slug: "emira", nameNl: "Emira", nameEn: "Emira", bodyType: "coupe" },
      { slug: "eletre", nameNl: "Eletre", nameEn: "Eletre", bodyType: "suv" },
      { slug: "evija", nameNl: "Evija", nameEn: "Evija", bodyType: "coupe" },
      { slug: "elise", nameNl: "Elise", nameEn: "Elise", bodyType: "coupe" },
      { slug: "exige", nameNl: "Exige", nameEn: "Exige", bodyType: "coupe" },
    ],
  },
  {
    slug: "maserati",
    nameNl: "Maserati",
    nameEn: "Maserati",
    models: [
      { slug: "ghibli", nameNl: "Ghibli", nameEn: "Ghibli", bodyType: "sedan" },
      { slug: "quattroporte", nameNl: "Quattroporte", nameEn: "Quattroporte", bodyType: "sedan" },
      { slug: "levante", nameNl: "Levante", nameEn: "Levante", bodyType: "suv" },
      { slug: "grecale", nameNl: "Grecale", nameEn: "Grecale", bodyType: "suv" },
      { slug: "mc20", nameNl: "MC20", nameEn: "MC20", bodyType: "coupe" },
    ],
  },
  {
    slug: "mclaren",
    nameNl: "McLaren",
    nameEn: "McLaren",
    models: [
      { slug: "senna", nameNl: "Senna", nameEn: "Senna", bodyType: "coupe" },
      { slug: "720s", nameNl: "720S", nameEn: "720S", bodyType: "coupe" },
      { slug: "artura", nameNl: "Artura", nameEn: "Artura", bodyType: "coupe" },
      { slug: "gt", nameNl: "GT", nameEn: "GT", bodyType: "coupe" },
      { slug: "765lt", nameNl: "765LT", nameEn: "765LT", bodyType: "coupe" },
    ],
  },
  {
    slug: "mini",
    nameNl: "Mini",
    nameEn: "Mini",
    models: [
      { slug: "cooper", nameNl: "Cooper", nameEn: "Cooper", bodyType: "hatchback" },
      { slug: "countryman", nameNl: "Countryman", nameEn: "Countryman", bodyType: "suv" },
      { slug: "clubman", nameNl: "Clubman", nameEn: "Clubman", bodyType: "wagon" },
    ],
  },
  {
    slug: "mitsubishi",
    nameNl: "Mitsubishi",
    nameEn: "Mitsubishi",
    models: [
      { slug: "outlander", nameNl: "Outlander", nameEn: "Outlander", bodyType: "suv" },
      { slug: "asx", nameNl: "ASX", nameEn: "ASX", bodyType: "suv" },
      { slug: "eclipse-cross", nameNl: "Eclipse Cross", nameEn: "Eclipse Cross", bodyType: "suv" },
      { slug: "space-star", nameNl: "Space Star", nameEn: "Space Star", bodyType: "hatchback" },
    ],
  },
  {
    slug: "nissan",
    nameNl: "Nissan",
    nameEn: "Nissan",
    models: [
      { slug: "micra", nameNl: "Micra", nameEn: "Micra", bodyType: "hatchback" },
      { slug: "qashqai", nameNl: "Qashqai", nameEn: "Qashqai", bodyType: "suv" },
      { slug: "juke", nameNl: "Juke", nameEn: "Juke", bodyType: "suv" },
      { slug: "leaf", nameNl: "Leaf", nameEn: "Leaf", bodyType: "hatchback" },
      { slug: "x-trail", nameNl: "X-Trail", nameEn: "X-Trail", bodyType: "suv" },
      { slug: "z", nameNl: "Z", nameEn: "Z", bodyType: "coupe" },
    ],
  },
  {
    slug: "pagani",
    nameNl: "Pagani",
    nameEn: "Pagani",
    models: [
      { slug: "huayra", nameNl: "Huayra", nameEn: "Huayra", bodyType: "coupe" },
      { slug: "utopia", nameNl: "Utopia", nameEn: "Utopia", bodyType: "coupe" },
    ],
  },
  {
    slug: "polestar",
    nameNl: "Polestar",
    nameEn: "Polestar",
    models: [
      { slug: "polestar-2", nameNl: "Polestar 2", nameEn: "Polestar 2", bodyType: "sedan" },
      { slug: "polestar-3", nameNl: "Polestar 3", nameEn: "Polestar 3", bodyType: "suv" },
      { slug: "polestar-4", nameNl: "Polestar 4", nameEn: "Polestar 4", bodyType: "suv" },
    ],
  },
  {
    slug: "porsche",
    nameNl: "Porsche",
    nameEn: "Porsche",
    models: [
      { slug: "911", nameNl: "911", nameEn: "911", bodyType: "coupe" },
      { slug: "cayenne", nameNl: "Cayenne", nameEn: "Cayenne", bodyType: "suv" },
      { slug: "macan", nameNl: "Macan", nameEn: "Macan", bodyType: "suv" },
      { slug: "taycan", nameNl: "Taycan", nameEn: "Taycan", bodyType: "sedan" },
      { slug: "panamera", nameNl: "Panamera", nameEn: "Panamera", bodyType: "sedan" },
      { slug: "cayman", nameNl: "Cayman", nameEn: "Cayman", bodyType: "coupe" },
    ],
  },
  {
    slug: "rimac",
    nameNl: "Rimac",
    nameEn: "Rimac",
    models: [
      { slug: "nevera", nameNl: "Nevera", nameEn: "Nevera", bodyType: "coupe" },
    ],
  },
  {
    slug: "rolls-royce",
    nameNl: "Rolls-Royce",
    nameEn: "Rolls-Royce",
    models: [
      { slug: "ghost", nameNl: "Ghost", nameEn: "Ghost", bodyType: "sedan" },
      { slug: "wraith", nameNl: "Wraith", nameEn: "Wraith", bodyType: "coupe" },
      { slug: "cullinan", nameNl: "Cullinan", nameEn: "Cullinan", bodyType: "suv" },
      { slug: "spectre", nameNl: "Spectre", nameEn: "Spectre", bodyType: "coupe" },
      { slug: "phantom", nameNl: "Phantom", nameEn: "Phantom", bodyType: "sedan" },
    ],
  },
  {
    slug: "rover",
    nameNl: "Rover",
    nameEn: "Rover",
    models: [
      { slug: "75", nameNl: "75", nameEn: "75", bodyType: "sedan" },
      { slug: "25", nameNl: "25", nameEn: "25", bodyType: "hatchback" },
      { slug: "45", nameNl: "45", nameEn: "45", bodyType: "sedan" },
    ],
  },
  {
    slug: "seat",
    nameNl: "Seat",
    nameEn: "Seat",
    models: [
      { slug: "ibiza", nameNl: "Ibiza", nameEn: "Ibiza", bodyType: "hatchback" },
      { slug: "leon", nameNl: "Leon", nameEn: "Leon", bodyType: "hatchback" },
      { slug: "arona", nameNl: "Arona", nameEn: "Arona", bodyType: "suv" },
      { slug: "ateca", nameNl: "Ateca", nameEn: "Ateca", bodyType: "suv" },
      { slug: "tarraco", nameNl: "Tarraco", nameEn: "Tarraco", bodyType: "suv" },
    ],
  },
  {
    slug: "skoda",
    nameNl: "Škoda",
    nameEn: "Skoda",
    models: [
      { slug: "fabia", nameNl: "Fabia", nameEn: "Fabia", bodyType: "hatchback" },
      { slug: "octavia", nameNl: "Octavia", nameEn: "Octavia", bodyType: "sedan" },
      { slug: "superb", nameNl: "Superb", nameEn: "Superb", bodyType: "sedan" },
      { slug: "kamiq", nameNl: "Kamiq", nameEn: "Kamiq", bodyType: "suv" },
      { slug: "karoq", nameNl: "Karoq", nameEn: "Karoq", bodyType: "suv" },
      { slug: "kodiaq", nameNl: "Kodiaq", nameEn: "Kodiaq", bodyType: "suv" },
      { slug: "enyaq", nameNl: "Enyaq", nameEn: "Enyaq", bodyType: "suv" },
    ],
  },
  {
    slug: "smart",
    nameNl: "Smart",
    nameEn: "Smart",
    models: [
      { slug: "fortwo", nameNl: "Fortwo", nameEn: "Fortwo", bodyType: "hatchback" },
      { slug: "forfour", nameNl: "Forfour", nameEn: "Forfour", bodyType: "hatchback" },
      { slug: "1", nameNl: "#1", nameEn: "#1", bodyType: "suv" },
      { slug: "3", nameNl: "#3", nameEn: "#3", bodyType: "suv" },
    ],
  },
  {
    slug: "spyker",
    nameNl: "Spyker",
    nameEn: "Spyker",
    models: [
      { slug: "c8", nameNl: "C8", nameEn: "C8", bodyType: "coupe" },
    ],
  },
  {
    slug: "subaru",
    nameNl: "Subaru",
    nameEn: "Subaru",
    models: [
      { slug: "impreza", nameNl: "Impreza", nameEn: "Impreza", bodyType: "hatchback" },
      { slug: "outback", nameNl: "Outback", nameEn: "Outback", bodyType: "wagon" },
      { slug: "forester", nameNl: "Forester", nameEn: "Forester", bodyType: "suv" },
      { slug: "xv", nameNl: "XV", nameEn: "XV", bodyType: "suv" },
      { slug: "brz", nameNl: "BRZ", nameEn: "BRZ", bodyType: "coupe" },
    ],
  },
  {
    slug: "toyota",
    nameNl: "Toyota",
    nameEn: "Toyota",
    models: [
      { slug: "yaris", nameNl: "Yaris", nameEn: "Yaris", bodyType: "hatchback" },
      { slug: "corolla", nameNl: "Corolla", nameEn: "Corolla", bodyType: "sedan" },
      { slug: "rav4", nameNl: "RAV4", nameEn: "RAV4", bodyType: "suv" },
      { slug: "c-hr", nameNl: "C-HR", nameEn: "C-HR", bodyType: "suv" },
      { slug: "aygo", nameNl: "Aygo", nameEn: "Aygo", bodyType: "hatchback" },
      { slug: "bz4x", nameNl: "bZ4X", nameEn: "bZ4X", bodyType: "suv" },
    ],
  },
  {
    slug: "volvo",
    nameNl: "Volvo",
    nameEn: "Volvo",
    models: [
      { slug: "v40", nameNl: "V40", nameEn: "V40", bodyType: "hatchback" },
      { slug: "v60", nameNl: "V60", nameEn: "V60", bodyType: "wagon" },
      { slug: "xc40", nameNl: "XC40", nameEn: "XC40", bodyType: "suv" },
      { slug: "xc60", nameNl: "XC60", nameEn: "XC60", bodyType: "suv" },
      { slug: "xc90", nameNl: "XC90", nameEn: "XC90", bodyType: "suv" },
      { slug: "ex30", nameNl: "EX30", nameEn: "EX30", bodyType: "suv" },
    ],
  },
  {
    slug: "zeekr",
    nameNl: "Zeekr",
    nameEn: "Zeekr",
    models: [
      { slug: "001", nameNl: "001", nameEn: "001", bodyType: "hatchback" },
      { slug: "009", nameNl: "009", nameEn: "009", bodyType: "mpv" },
      { slug: "x", nameNl: "X", nameEn: "X", bodyType: "suv" },
    ],
  },
  {
    slug: "zenvo",
    nameNl: "Zenvo",
    nameEn: "Zenvo",
    models: [
      { slug: "tsr", nameNl: "TSR", nameEn: "TSR", bodyType: "coupe" },
      { slug: "st1", nameNl: "ST1", nameEn: "ST1", bodyType: "coupe" },
    ],
  },
];

const achievements = [
  { key: "first_spot", nameNl: "Eerste spot", nameEn: "First spot", descriptionNl: "Je eerste auto gespot", descriptionEn: "Spot your first car", sortOrder: 1 },
  { key: "spots_10", nameNl: "10 spots", nameEn: "10 spots", descriptionNl: "10 auto's gespot", descriptionEn: "Spot 10 cars", sortOrder: 2 },
  { key: "spots_50", nameNl: "50 spots", nameEn: "50 spots", descriptionNl: "50 auto's gespot", descriptionEn: "Spot 50 cars", sortOrder: 3 },
  { key: "spots_100", nameNl: "100 spots", nameEn: "100 spots", descriptionNl: "100 auto's gespot", descriptionEn: "Spot 100 cars", sortOrder: 4 },
  { key: "brands_5", nameNl: "5 merken", nameEn: "5 brands", descriptionNl: "Auto's van 5 verschillende merken gespot", descriptionEn: "Spot cars from 5 different brands", sortOrder: 5 },
  { key: "brand_100", nameNl: "Merk compleet", nameEn: "Brand complete", descriptionNl: "100% van een automerk gespot", descriptionEn: "Spot 100% of a brand's models", sortOrder: 6 },
  { key: "brands_3_100", nameNl: "Drie merken vol", nameEn: "Three brands complete", descriptionNl: "3 merken op 100%", descriptionEn: "Complete 3 brands at 100%", sortOrder: 7 },
  { key: "streak_7", nameNl: "Week streak", nameEn: "7-day streak", descriptionNl: "7 dagen achter elkaar minstens 1 spot", descriptionEn: "Spot at least 1 car for 7 days in a row", sortOrder: 8 },
  { key: "featured_spot", nameNl: "Uitgelicht", nameEn: "Featured", descriptionNl: "Eerste uitgelichte spot gezet", descriptionEn: "Set your first featured spot", sortOrder: 9 },
  { key: "night_spotter", nameNl: "Nachtspotter", nameEn: "Night spotter", descriptionNl: "Een spot toegevoegd na 22:00", descriptionEn: "Add a spot after 10 PM", sortOrder: 10 },
  { key: "early_bird", nameNl: "Vroege vogel", nameEn: "Early bird", descriptionNl: "Een spot toegevoegd voor 08:00", descriptionEn: "Add a spot before 8 AM", sortOrder: 11 },
  { key: "monthly_spot_winner", nameNl: "Maandelijkse spot winnaar", nameEn: "Monthly Spot Winner", descriptionNl: "De mooiste spot van de maand gewonnen", descriptionEn: "Won the monthly spot challenge", sortOrder: 12 },
];

async function main() {
  console.log("Seeding brands and models...");
  for (let i = 0; i < brandsWithModels.length; i++) {
    const b = brandsWithModels[i];
    const brand = await prisma.brand.upsert({
      where: { slug: b.slug },
      create: { slug: b.slug, nameNl: b.nameNl, nameEn: b.nameEn, sortOrder: i },
      update: { nameNl: b.nameNl, nameEn: b.nameEn, sortOrder: i },
    });
    for (let j = 0; j < b.models.length; j++) {
      const m = b.models[j];
      await prisma.model.upsert({
        where: { brandId_slug: { brandId: brand.id, slug: m.slug } },
        create: { brandId: brand.id, slug: m.slug, nameNl: m.nameNl, nameEn: m.nameEn, bodyType: m.bodyType ?? null, sortOrder: j },
        update: { nameNl: m.nameNl, nameEn: m.nameEn, bodyType: m.bodyType ?? null, sortOrder: j },
      });
    }
  }

  console.log("Seeding achievements...");
  for (let i = 0; i < achievements.length; i++) {
    const a = achievements[i];
    await prisma.achievement.upsert({
      where: { key: a.key },
      create: { ...a, sortOrder: a.sortOrder },
      update: { nameNl: a.nameNl, nameEn: a.nameEn, descriptionNl: a.descriptionNl ?? null, descriptionEn: a.descriptionEn ?? null, sortOrder: a.sortOrder },
    });
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail) {
    const updated = await prisma.user.updateMany({
      where: { email: adminEmail.trim().toLowerCase() },
      data: { role: "admin" },
    });
    if (updated.count > 0) {
      console.log(`Set role=admin for ${updated.count} user(s) with email ${adminEmail}`);
    }
  }

  // Set admin for user with username 'ruben'
  const rubenAdmin = await prisma.user.updateMany({
    where: { username: "ruben" },
    data: { role: "admin" },
  });
  if (rubenAdmin.count > 0) {
    console.log("Set role=admin for user with username ruben");
  }

  console.log("Seed done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
