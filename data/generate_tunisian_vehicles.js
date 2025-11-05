// Generate realistic Tunisian vehicle registration data

const tunisianFirstNames = [
  'Mohamed', 'Ahmed', 'Ali', 'Fatima', 'Aisha', 'Yasmine', 'Karim', 'Nadia',
  'Omar', 'Leila', 'Mehdi', 'Sana', 'Bilal', 'Amira', 'Youssef', 'Salma',
  'Tarek', 'Hana', 'Rami', 'Nouha', 'Firas', 'Dorra', 'Walid', 'Ines',
  'Hatem', 'Meriem', 'Sofiane', 'Rim', 'Kamel', 'Asma'
];

const tunisianLastNames = [
  'Ben Ali', 'Trabelsi', 'Bouazizi', 'Khedher', 'Hamdi', 'Mejri', 'Gharbi',
  'Saidi', 'Sfar', 'Chebbi', 'Zouari', 'Jlassi', 'Karoui', 'Belhadj',
  'Mansouri', 'Dridi', 'Oueslati', 'Chouchane', 'Belhaj', 'Bouslama',
  'Ghali', 'Essid', 'Mokni', 'Ayari', 'Tlili'
];

const vehicleMakes = [
  'Peugeot', 'Renault', 'Citroën', 'Dacia', 'Volkswagen', 'Toyota',
  'Hyundai', 'Kia', 'Nissan', 'Seat', 'Fiat', 'Ford', 'Opel'
];

const models = {
  'Peugeot': ['206', '207', '208', '301', '308', '508', '2008', '3008'],
  'Renault': ['Clio', 'Symbol', 'Megane', 'Fluence', 'Duster', 'Capture'],
  'Citroën': ['C3', 'C4', 'C-Elysée', 'Berlingo'],
  'Dacia': ['Logan', 'Sandero', 'Duster', 'Lodgy'],
  'Volkswagen': ['Golf', 'Polo', 'Passat', 'Tiguan'],
  'Toyota': ['Corolla', 'Yaris', 'RAV4', 'Land Cruiser'],
  'Hyundai': ['i10', 'i20', 'Accent', 'Elantra', 'Tucson'],
  'Kia': ['Picanto', 'Rio', 'Cerato', 'Sportage'],
  'Nissan': ['Micra', 'Sunny', 'Qashqai', 'X-Trail'],
  'Seat': ['Ibiza', 'Leon', 'Arona'],
  'Fiat': ['Punto', '500', 'Tipo', 'Panda'],
  'Ford': ['Fiesta', 'Focus', 'Kuga'],
  'Opel': ['Corsa', 'Astra', 'Insignia']
};

const colors = [
  'White', 'Black', 'Silver', 'Gray', 'Red', 'Blue', 'Green', 'Beige', 'Brown'
];

const statuses = ['Active', 'Active', 'Active', 'Active', 'Active', 'Suspended', 'Expired'];

const plateTypes = [
  'Standard', 'Standard', 'Standard', 'Standard', 'Standard', 'Standard',
  'Government', 'Diplomatic', 'Rental', 'Temporary'
];

const tunisianRegions = [
  'Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Sfax', 'Sousse', 'Nabeul',
  'Bizerte', 'Gabès', 'Kairouan', 'Monastir', 'Gafsa', 'Medenine',
  'Kasserine', 'Mahdia', 'Sidi Bouzid', 'Tataouine', 'Tozeur'
];

// Series used from 2011-2024 based on documentation
const series = [
  '159', '161', '162', '163', '164', '165', '168', '169', '170', '171',
  '172', '173', '174', '175', '176', '178', '190', '191', '194', '195',
  '196', '197', '198', '199', '200', '203', '204', '205', '206', '210',
  '211', '212', '213', '215', '216', '217', '221', '222', '223', '224',
  '225', '226', '227', '228', '229', '230', '239', '243', '244'
];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateLicensePlate() {
  const ser = random(series);
  const num = String(randomInt(1, 9999)).padStart(4, '0');
  return `${ser} تونس ${num}`;
}

function generateTunisianPhone() {
  const prefixes = ['20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '50', '51', '52', '53', '54', '55', '56', '57', '58', '59'];
  return `+216 ${random(prefixes)} ${randomInt(100, 999)} ${randomInt(100, 999)}`;
}

function generateRegistrationDate() {
  const year = randomInt(2015, 2024);
  const month = String(randomInt(1, 12)).padStart(2, '0');
  const day = String(randomInt(1, 28)).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function generateVehicle() {
  const make = random(vehicleMakes);
  const model = random(models[make]);
  const firstName = random(tunisianFirstNames);
  const lastName = random(tunisianLastNames);
  
  return {
    license_plate: generateLicensePlate(),
    owner_name: `${firstName} ${lastName}`,
    owner_phone: generateTunisianPhone(),
    vehicle_make: make,
    vehicle_model: model,
    vehicle_year: randomInt(2008, 2024),
    vehicle_color: random(colors),
    registration_date: generateRegistrationDate(),
    status: random(statuses),
    plate_type: random(plateTypes),
    region: random(tunisianRegions)
  };
}

// Generate 120 unique vehicles
const vehicles = [];
const usedPlates = new Set();

while (vehicles.length < 120) {
  const vehicle = generateVehicle();
  if (!usedPlates.has(vehicle.license_plate)) {
    usedPlates.add(vehicle.license_plate);
    vehicles.push(vehicle);
  }
}

console.log(JSON.stringify(vehicles, null, 2));
