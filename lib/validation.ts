import { z } from "zod";

export const UserFormValidation = z.object({
  cpf: z .string()
    .min(12, "CPF tem que ter no minimo 9 numeros"),
  rg: z .string().optional()
});

export const PatientFormValidation = z.object({
  cpf: z.string()
  .min(2, "Nome tem que ter no minimo 2 letras")
  .max(50, "Nome tem que ser no Maximo 50 letras"),
  rg: z.string().optional(),
  userId: z.string().optional(),
  name: z.string()
    .min(2, "Nome tem que ter no minimo 2 letras")
    .max(50, "Nome tem que ser no Maximo 50 letras"),
  email: z.string().optional(),
  phone: z.string()
    .refine((phone) => /^\+\d{10,15}$/.test, "Número de Telefone Invalido").optional(),
  birthDate: z.coerce.date().optional(),
  gender: z.string(),
  address: z.string().optional(),
  occupation: z.string(),
  emergencyContactName: z.string(),
  emergencyContactNumber: z.string()
    .refine((emergencyContactNumber) => /^\+\d{10,15}$/.test,
      "Invalid phone number"
    ),
  doctorName: z.string(),
  insuranceProvider: z.string(),
  insurancePolicyNumber: z.string(),
  allergies: z.string().optional(),
  currentMedication: z.string().optional(),
  familyMedicalHistory: z.string().optional(),
  pastMedicalHistory: z.string().optional(),
  treatmentConsent: z.boolean().default(false),
  disclosureConsent: z.boolean().default(false),
  privacyConsent: z.boolean().default(false)
});

export const CreateAppointmentSchema = z.object({
  doctorName: z.string().optional(),
  doctorId: z.string()
  .min(2, "Nenhum Médico Escolhido"),
  specialtyId: z.string()
  .min(2, "Nenhuma Especialidade Escolhida"),
  schedule: z.coerce.date(),
  specialtyName: z.string().optional(),
  reason: z
    .string()
    .min(2, "Motivo tem que ter no minimo 2 letras")
    .max(500, "Motivo tem que ter no maximo 500 letras"),
  note: z.string().optional(),
  cancellationReason: z.string().optional(),
});

export const ScheduleAppointmentSchema = z.object({
  doctorName: z.string().optional(),
  doctorId: z.string().optional(),
  specialtyId: z.string().optional(),
  specialtyName: z.string().optional(),
  schedule: z.coerce.date(),
  reason: z.string().optional(),
  note: z.string().optional(),
  cancellationReason: z.string().optional(),
});

export const CancelAppointmentSchema = z.object({
  doctorName: z.string().optional(),
  doctorId: z.string().optional(),
  specialtyId: z.string().optional(),
  schedule: z.coerce.date(),
  specialtyName: z.string().optional(),
  reason: z.string().optional(),
  note: z.string().optional(),
  cancellationReason: z
    .string()
    .min(2, "Motivo tem que ter no minimo 2 letras")
});

export function getAppointmentSchema(type: string) {
  switch (type) {
    case "create":
      return CreateAppointmentSchema;
    case "cancel":
      return CancelAppointmentSchema;
    default:
      return ScheduleAppointmentSchema;
  }
}

export const UpdateAppointmentSchema = z.object({
  doctorName: z.string(),
  doctorId: z.string().optional(),
  specialtyId: z.string().optional(),
  specialtyName: z.string().optional(),
  schedule: z.coerce.date(),
  reason: z.string().optional(),
  note: z.string().optional(),
  cancellationReason: z.string().optional()
});

export const DoctorFormValidation = z.object({
  name: z.string()
    .min(2, "Nome tem que ter no minimo 2 letras")
    .max(50, "Nome tem que ter no Maximo 50 letras"),
  email:z.string().optional(),
  phone:z.string().optional(),
});

export const SpecialtyFormValidation = z.object({
  name: z.string()
  .min(2, "Nome tem que ter no minimo 2 letras")
  .max(50, "Nome tem que ter no Maximo 50 letras"),
  description:z.string().optional(),
  price:z.string().optional(),
  cost:z.string().optional(),
});