import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const TEST_OPERATOR_EMAIL = 'operator@petropulse.com';
const TEST_OPERATOR_PASSWORD = 'test123';
const ADMIN_EMAIL = 'admin@petropulse.com';
const ADMIN_PASSWORD = 'admin123';

const warriStations = [
  {
    name: "NNPC Petrol Station",
    address: "Okuokoko, Warri, Delta State",
    latitude: 5.5655444,
    longitude: 5.8168129,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Forte Oil Filling Station",
    address: "Effurun-Sapele Road, Warri, Delta State",
    latitude: 5.54784,
    longitude: 5.78002,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Oando - Sunny Okolie Service Station",
    address: "KM 5 Refinery Road, Ekpan, Warri, Delta State",
    latitude: 5.5692264,
    longitude: 5.7460487,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Mobil Filling Station",
    address: "Warri-Sapele Road, Warri, Delta State",
    latitude: 5.52759,
    longitude: 5.77351,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Foyal Filling Station",
    address: "Enerhen Road, Warri, Delta State",
    latitude: 5.52743,
    longitude: 5.77447,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "NELMIC Filling Station",
    address: "Airport Road, Warri, Delta State",
    latitude: 5.54572,
    longitude: 5.77291,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Kobay Filling Station",
    address: "Ogunu Road, Warri, Delta State",
    latitude: 5.52928,
    longitude: 5.72255,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Pagson Motors Filling Station",
    address: "Airport Road, Warri, Delta State",
    latitude: 5.54206,
    longitude: 5.75538,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Benjones Filling Station",
    address: "Omovie Street, Warri, Delta State",
    latitude: 5.53406,
    longitude: 5.76,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Martrix Filling Station",
    address: "Airport Road, Warri, Delta State",
    latitude: 5.53259,
    longitude: 5.74152,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Bonosik Oil and Gas Filling Station",
    address: "31 Onokuta Street, Warri, Delta State",
    latitude: 5.53424,
    longitude: 5.76174,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Senior Staff Cooperative Filling Station",
    address: "Housing Complex Road, Warri, Delta State",
    latitude: 5.54445,
    longitude: 5.74358,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Asolyn Filling Station",
    address: "Airport Road, Warri, Delta State",
    latitude: 5.54098,
    longitude: 5.75374,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Pato Ohis Filling Station",
    address: "Enerhen Road, Warri, Delta State",
    latitude: 5.54117,
    longitude: 5.78338,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Jebale Pet. and Gas Filling Station",
    address: "Cele Road, Warri, Delta State",
    latitude: 5.57137,
    longitude: 5.72368,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Ayenayeri Filling Station",
    address: "Airport Road, Warri, Delta State",
    latitude: 5.54181,
    longitude: 5.7661,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Delta Gasoline Filling Station",
    address: "Warri-Ughelli Road, Warri, Delta State",
    latitude: 5.57097,
    longitude: 5.80939,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "A.A. Rano Filling Station",
    address: "Effurun-Sapele Road, Warri, Delta State",
    latitude: 5.55066,
    longitude: 5.78146,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "CVC Filling Station",
    address: "Warri, Delta State",
    latitude: 5.56904,
    longitude: 5.73821,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Ovus Nig. Ltd",
    address: "Ekpan, Warri, Delta State",
    latitude: 5.56957,
    longitude: 5.74459,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Chit-Lish Filling Station",
    address: "Jakpa Road, Warri, Delta State",
    latitude: 5.56578,
    longitude: 5.76013,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Chi Tim Filling Station",
    address: "Warri, Delta State",
    latitude: 5.56898,
    longitude: 5.72785,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Joceco Filling Station",
    address: "NNPC Housing Complex Road, Warri, Delta State",
    latitude: 5.56601,
    longitude: 5.74387,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "French Joga Nig. Ltd Filling Station",
    address: "NNPC Housing Complex Road, Warri, Delta State",
    latitude: 5.56862,
    longitude: 5.74439,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Kobay Ventures Filling Station",
    address: "Ekpan, Warri, Delta State",
    latitude: 5.56933,
    longitude: 5.74313,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Falcon Bay Oil Filling Station",
    address: "PTI Road, Warri, Delta State",
    latitude: 5.57316,
    longitude: 5.80017,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "FORMAS Filling Station",
    address: "62 Hospital Road, Warri, Delta State",
    latitude: 5.56395,
    longitude: 5.75517,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Ovoh Filling Station",
    address: "Enerhen Road, Warri, Delta State",
    latitude: 5.52830,
    longitude: 5.78086,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Admuscon Filling Station",
    address: "Warri, Delta State",
    latitude: 5.51966,
    longitude: 5.75613,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Amefua Investment Filling Station",
    address: "Okere-Ugborikoko Road, Warri, Delta State",
    latitude: 5.53589,
    longitude: 5.75870,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Cumono Ventures Filling Station",
    address: "Hospital Road, Warri, Delta State",
    latitude: 5.56232,
    longitude: 5.74796,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "New Citizen Filling Station",
    address: "NNPC Housing Complex, Warri, Delta State",
    latitude: 5.55238,
    longitude: 5.74410,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "TEA Filling Station",
    address: "Jakpa Road, Warri, Delta State",
    latitude: 5.56464,
    longitude: 5.76315,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "St. Luke Pet. Ltd. Filling Station",
    address: "107B Jakpa Road, Warri, Delta State",
    latitude: 5.55895,
    longitude: 5.77628,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Godstime Pet. Filling Station",
    address: "Housing Complex Road, Warri, Delta State",
    latitude: 5.56212,
    longitude: 5.74420,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Matrix Filling Station",
    address: "PTI Road, Warri, Delta State",
    latitude: 5.56907,
    longitude: 5.79787,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Total Filling Station",
    address: "Warri, Delta State",
    latitude: 5.5162732,
    longitude: 5.7600191,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Oando Filling Station",
    address: "Effurun-Sapele Road, Warri, Delta State",
    latitude: 5.54813,
    longitude: 5.78103,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  },

  {
    name: "Conoil Filling Station",
    address: "Effurun-Sapele Road, Warri, Delta State",
    latitude: 5.54843,
    longitude: 5.77872,
    contact: "",
    openingHours: "",
    prices: {
      PMS: null,
      AGO: null,
      DPK: null
    },
    availability: {
      PMS: true,
      AGO: true,
      DPK: true
    }
  }
];

async function main() {
  console.log('Seeding database...');
  console.log('Clearing existing station data...');

  await prisma.priceRequest.deleteMany();
  await prisma.priceHistory.deleteMany();
  await prisma.price.deleteMany();
  await prisma.availability.deleteMany();
  await prisma.station.deleteMany();

  console.log('Existing station data cleared.');

  const passwordHash = await bcrypt.hash(TEST_OPERATOR_PASSWORD, 10);
  const testOperator = await prisma.operator.upsert({
    where: { email: TEST_OPERATOR_EMAIL },
    update: { password: passwordHash },
    create: {
      email: TEST_OPERATOR_EMAIL,
      password: passwordHash,
      name: "Test Operator",
      role: "operator",
    }
  });
  console.log(`Test operator ready: ${testOperator.email}`);

  const adminHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const admin = await prisma.operator.upsert({
    where: { email: ADMIN_EMAIL },
    update: { password: adminHash },
    create: {
      email: ADMIN_EMAIL,
      password: adminHash,
      name: "Admin",
      role: "admin",
    }
  });
  console.log(`Admin ready: ${admin.email}`);

  for (const stationData of warriStations) {
    const station = await prisma.station.create({
      data: {
        name: stationData.name,
        address: stationData.address,
        latitude: stationData.latitude,
        longitude: stationData.longitude,
        contact: stationData.contact,
        openingHours: stationData.openingHours,
        operatorId: testOperator.id,
        prices: {
          create: {
            PMS: stationData.prices.PMS,
            AGO: stationData.prices.AGO,
            DPK: stationData.prices.DPK
          }
        },
        availability: {
          create: {
            PMS: stationData.availability.PMS,
            AGO: stationData.availability.AGO,
            DPK: stationData.availability.DPK
          }
        }
      }
    });
    console.log(`Created station: ${station.name}`);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
