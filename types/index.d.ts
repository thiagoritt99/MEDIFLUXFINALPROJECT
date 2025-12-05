import { Patient, Appointment, User } from "@prisma/client";

declare type SearchParamProps = {
  params: { [key: string]: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

declare type Gender = "Masculino" | "Feminino" | "Outro";
declare type Status = "pending" | "scheduled" | "cancelled" | "completed";

declare interface CreateUserParams {
  name: string;
  email: string;
  phone: string;
}
declare interface User extends CreateUserParams {
  $id: string;
  patientData: Patient
}

declare interface RegisterUserParams extends CreateUserParams {
  userId: string;
  birthDate: Date;
  gender: Gender;
  address: string;
  occupation: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  doctorName: string;
  insuranceProvider: string;
  insurancePolicyNumber: string;
  allergies: string | undefined;
  currentMedication: string | undefined;
  familyMedicalHistory: string | undefined;
  pastMedicalHistory: string | undefined;
  identificationType: string | undefined;
  identificationNumber: string | undefined;
  identificationDocument: FormData | undefined;
  privacyConsent: boolean;
}

declare type CreateAppointmentParams = {
  userId: string;
  patient: string;
  doctorName: string;
  reason: string;
  schedule: Date;
  status: Status;
  note: string | undefined;
};

declare type UpdateAppointmentParams = {
  appointmentId: string;
  userId: string;
  appointment: Appointment;
  type: string;
};


export type SafePatient = Omit<
Patient,
'createdAt' | 'updatedAt'
> & {
    createdAt: string;
    updatedAt: string;
};

export type SafeAppointment = Omit<
Appointment,
'createdAt' | 'updatedAt' | 'schedule'
> & {
    createdAt: string;
    updatedAt: string;
    schedule: string;
};

export type SafeUser = Omit<
User,
'createdAt' | 'updatedAt'
> & {
    createdAt: string;
    updatedAt: string;
};