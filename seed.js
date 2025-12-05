const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');

const prisma = new PrismaClient();

// List of predefined medical specialties
const medicalSpecialties = [
  'Cardiology',
  'Neurology',
  'Pediatrics',
  'Orthopedics',
  'Dermatology',
  'Internal Medicine',
  'Surgery',
  'Gynecology',
  'Psychiatry',
  'Radiology',
  'Ophthalmology',
  'Urology',
  'Gastroenterology',
  'Oncology',
  'Endocrinology',
  'Hematology',
  'Pulmonology',
  'Rheumatology',
  'Nephrology',
  'Allergy and Immunology',
  'Anesthesiology'
];

// List of predefined doctors
const doctorList = [
  { name: 'John Doe', email: 'jhondoe@email.com', phone: '1234567890' },
  { name: 'Jane Doe', email: 'janedoe@jemail.com', phone: '0987654321' },
  { name: 'Michael Smith', email: 'michaelsmith@email.com', phone: '1234567892' },
  { name: 'Sarah Johnson', email: 'sarahjohnson@email.com', phone: '1234567893' },
  { name: 'Robert Brown', email: 'robertbrown@email.com', phone: '1234567894' },
  { name: 'Lisa Williams', email: 'lisawilliams@email.com', phone: '1234567895' },
  { name: 'James Wilson', email: 'jameswilson@email.com', phone: '1234567896' },
  { name: 'Emily Davis', email: 'emilydavis@email.com', phone: '1234567897' },
  { name: 'Daniel Miller', email: 'danielmiller@email.com', phone: '1234567898' },
  { name: 'Laura Taylor', email: 'laurataylor@email.com', phone: '1234567899' },
  { name: 'David Anderson', email: 'davidanderson@email.com', phone: '1234567800' },
  { name: 'Olivia Martinez', email: 'oliviamartinez@email.com', phone: '1234567801' },
  { name: 'Matthew Thomas', email: 'matthewthomas@email.com', phone: '1234567802' },
  { name: 'Sophia Jackson', email: 'sophiajackson@email.com', phone: '1234567803' },
  { name: 'Christopher White', email: 'christopherwhite@email.com', phone: '1234567804' },
  { name: 'Mia Harris', email: 'miaharris@email.com', phone: '1234567805' },
  { name: 'Joshua Clark', email: 'joshuaclark@email.com', phone: '1234567806' },
  { name: 'Ava Lewis', email: 'avalewis@email.com', phone: '1234567807' },
  { name: 'Ethan Robinson', email: 'ethanrobinson@email.com', phone: '1234567808' },
  { name: 'Isabella Walker', email: 'isabellawalker@email.com', phone: '1234567809' },
  { name: 'Benjamin Hall', email: 'benjaminhall@email.com', phone: '1234567810' },
];


// Function to create or update predefined doctors
async function createPredefinedDoctors() {
  console.log('Creating or updating doctors...');
  return Promise.all(doctorList.map(doctor => 
    prisma.doctor.upsert({
      where: { name: doctor.name },
      update: {
        email: doctor.email,
        phone: doctor.phone,
      },
      create: doctor,
    })
  ));
}

// Function to create or update specialties from predefined list
async function createPredefinedSpecialties() {
  console.log('Creating or updating specialties...');
  return Promise.all(medicalSpecialties.map(name =>
    prisma.specialty.upsert({
      where: { name },
      update: {
        description: faker.lorem.sentence(),
        price: faker.commerce.price({ min: 100, max: 500, dec: 2 }),
        cost: faker.commerce.price({ min: 50, max: 400, dec: 2 }),
      },
      create: {
        name,
        description: faker.lorem.sentence(),
        price: faker.commerce.price({ min: 100, max: 500, dec: 2 }),
        cost: faker.commerce.price({ min: 50, max: 400, dec: 2 }),
      },
    })
  ));
}

// Function to get a random doctor ID and name
async function getRandomDoctor() {
  const doctors = await prisma.doctor.findMany();
  if (doctors.length === 0) throw new Error('No doctors found.');
  const randomIndex = Math.floor(Math.random() * doctors.length);
  return doctors[randomIndex];
}

// Function to get a random specialty ID and name
async function getRandomSpecialty() {
  const specialties = await prisma.specialty.findMany();
  if (specialties.length === 0) throw new Error('No specialties found.');
  const randomIndex = Math.floor(Math.random() * specialties.length);
  return specialties[randomIndex];
}

async function main() {
  // Populate doctors and specialties
  await createPredefinedDoctors();
  await createPredefinedSpecialties();

  // Create 25 users and patients
  console.log('Creating users and patients...');
  const usersAndPatients = [];
  for (let i = 0; i < 25; i++) {
    const user = await prisma.user.create({
      data: {
        cpf: faker.string.numeric(11),
        rg: faker.string.numeric(9),
      },
    });

    const patient = await prisma.patient.create({
      data: {
        userId: user.id,
        name: faker.person.fullName(),
        cpf: user.cpf,
        rg: faker.string.numeric(9),
        email: faker.internet.email(),
        phone: faker.string.numeric(10),
        gender: faker.person.sex(),
        birthDate: faker.date.birthdate(),
        address: faker.location.streetAddress(),
        occupation: faker.person.jobTitle(),
        emergencyContactName: faker.person.fullName(),
        emergencyContactNumber: faker.string.numeric(10),
        insuranceProvider: faker.company.name(),
        insurancePolicyNumber: faker.string.alphanumeric(10),
        allergies: faker.lorem.words(),
        currentMedication: faker.lorem.words(),
        familyMedicalHistory: faker.lorem.words(),
        identificationNumber: faker.string.alphanumeric(10),
        identificationDocumentId: faker.string.alphanumeric(10),
        identificationDocumentUrl: faker.internet.url(),
        pastMedicalHistory: faker.lorem.words(),
      },
    });

    usersAndPatients.push({ user, patient });
  }

  console.log('Users and patients created:', usersAndPatients.length);

  // Create 50 appointments
  console.log('Creating appointments...');
  const specialties = await prisma.specialty.findMany();
  const doctors = await prisma.doctor.findMany();
  const patients = await prisma.patient.findMany();

  for (let i = 0; i < 50; i++) {
    const doctor = await getRandomDoctor();
    const specialty = await getRandomSpecialty();
    const patient = patients[Math.floor(Math.random() * patients.length)];

    // Fetch the patient name based on patientId
    const patientWithDetails = await prisma.patient.findUnique({
      where: { id: patient.id },
      select: { name: true }
    });

    const appointment = await prisma.appointment.create({
      data: {
        userId: patient.userId,
        patientId: patient.id,
        schedule: faker.date.between({
          from: '2024-09-01T00:00:00.000Z',
          to: '2024-12-31T00:00:00.000Z'
        }),
        reason: faker.lorem.sentence(),
        note: faker.lorem.sentence(),
        doctorId: doctor.id,
        cancellationReason: faker.lorem.sentence(),
        specialtyId: specialty.id,
        doctorName: doctor.name,
        specialtyName: specialty.name,
        patientName: patientWithDetails?.name, // Ensure this matches the patient's name
        createdAt: faker.date.past(),
      },
    });

    console.log('Appointment created:', appointment);
  }

  console.log('Appointments created');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
