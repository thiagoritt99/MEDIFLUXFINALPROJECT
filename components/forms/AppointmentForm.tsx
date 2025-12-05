"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { SelectItem } from "@/components/ui/select";
import { getAppointmentSchema } from "@/lib/validation";
import { Appointment, Doctor, Specialty } from "@prisma/client";

import "react-datepicker/dist/react-datepicker.css";

import CustomFormField, { FormFieldType } from "./CustomFormField";
import SubmitButton from "../SubmitButton";
import { Form } from "../ui/form";
import { Status } from "@/types";
import axios from "axios";
import BackButton from "../BackButton";

export const AppointmentForm = ({
  userId,
  patientId,
  doctor,
  specialty,
  patientName,
  type = "create",
  appointment,
  setOpen,
}: {
  userId: string;
  patientId: string;
  doctor: Doctor[];
  specialty: Specialty[];
  patientName: string;
  type: "create" | "schedule" | "cancel";
  appointment?: Appointment | null;
  setOpen?: Dispatch<SetStateAction<boolean>>;
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const AppointmentFormValidation = getAppointmentSchema(type);

  const form = useForm<z.infer<typeof AppointmentFormValidation>>({
    resolver: zodResolver(AppointmentFormValidation),
    defaultValues: {
      doctorName: appointment?.doctorName || "",
      doctorId: appointment?.doctorId || "",
      specialtyName: appointment?.specialtyName || "",
      specialtyId: appointment?.specialtyId || "",
      schedule: appointment
        ? new Date(appointment?.schedule!)
        : new Date(Date.now()),
      reason: appointment?.reason || "",
      note: appointment?.note || "",
      cancellationReason: appointment?.cancellationReason || "",
    },
  });

  console.log("DOCTOR",doctor)
  console.log("SPECIALTY",specialty)

  const onSubmit = async (values: z.infer<typeof AppointmentFormValidation>) => {  
    setIsLoading(true);
    const selectedDoctor = doctor.find(doc => doc.id === values.doctorId);
    const selectedSpecialty = specialty.find(spec => spec.id === values.specialtyId);
  
    let status;
    switch (type) {
      case "schedule":
        status = "scheduled";
        break;
      case "cancel":
        status = "cancelled";
        break;
      default:
        status = "pending";
    }
  
    const appointmentData = {
      userId,
      patientId,
      doctorId: values.doctorId,
      specialtyId: values.specialtyId,
      patientName,
      specialtyName: selectedSpecialty ? selectedSpecialty.name : '',
      doctorName: selectedDoctor ? selectedDoctor.name : '',
      schedule: new Date(values.schedule),
      reason: values.reason!,
      status: status as Status,
      note: values.note || '',
      cancellationReason: values.cancellationReason || null,
    };
  
    try {
      if (type === "create" && patientId) {
        const response = await axios.post('/api/appointments', appointmentData);
        const newAppointmentId = response.data.id;
  
        if (newAppointmentId) {
          router.push(`/patients/${userId}/new-appointment/success?appointmentId=${newAppointmentId}`);
        }
      } else if (type === "schedule" || type === "cancel") {
        if (appointment) {
          const updatedAppointment = {
            userId,
            appointmentId: appointment.id,
            appointment: {
              specialtyName: selectedSpecialty ? selectedSpecialty.name : '',
              doctorName: selectedDoctor ? selectedDoctor.name : '',
              doctorId: values.doctorId,
              specialtyId: values.specialtyId,
              schedule: new Date(values.schedule),
              status: status as Status,
              cancellationReason: values.cancellationReason || null,
            },
            type,
          };
  
          await axios.put('/api/appointments', updatedAppointment);
          if (setOpen) setOpen(false);
          form.reset();
          router.refresh();
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  let buttonLabel;
  switch (type) {
    case "cancel":
      buttonLabel = "Cancelar Consults";
      break;
    case "schedule":
      buttonLabel = "Confirmar Consulta";
      break;
    default:
      buttonLabel = "Criar Consulta";
  }

  return (
    <>
    {type === "create" &&
      <BackButton
      onClick={() => router.back()}
      arrow
      className="max-w-fit mb-2"
      />
    }
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 space-y-6">
        {type === "create" && (
          <section className="mb-12 space-y-4">
            <h1 className="header">Marque uma Consulta</h1>
            <p className="text-dark-700">
              Crie uma Consulta Nova para o Paciente
            </p>
          </section>
        )}

        {type !== "cancel" && (
          <>
            <CustomFormField
              fieldType={FormFieldType.SELECT}
              control={form.control}
              name="doctorId"
              label="Médico"
              placeholder="Escolha um Médico"
              >
              {doctor.map((doc) => (
                <SelectItem key={doc.id} value={doc.id}>
                  <div className="flex cursor-pointer items-center gap-2">
                    <Image
                      src={''}
                      width={32}
                      height={32}
                      alt="doctor"
                      className="rounded-full border border-dark-500"
                    />
                    <p>{doc.name}</p>
                  </div>
                </SelectItem>
              ))}
            </CustomFormField>

            <CustomFormField
              fieldType={FormFieldType.SELECT}
              control={form.control}
              name="specialtyId"
              label="Especialidade"
              placeholder="Escolha uma Especialidade"
            >
              {specialty.map((spec) => (
                <SelectItem key={spec.id} value={spec.id}>
                  <div className="flex cursor-pointer items-center gap-2">
                    <p>{spec.name}</p>
                  </div>
                </SelectItem>
              ))}
            </CustomFormField>


            <CustomFormField
              fieldType={FormFieldType.DATE_PICKER}
              control={form.control}
              name="schedule"
              label="Data da Consulta"
              showTimeSelect
              dateFormat="dd/MM/yyyy  -  hh:mm aa"
            />

            <div
              className={`flex flex-col gap-6  ${type === "create" && "xl:flex-row"}`}
            >
              <CustomFormField
                fieldType={FormFieldType.TEXTAREA}
                control={form.control}
                name="reason"
                label="Motivo da Consulta"
                placeholder="Dor de Cabeça, Febre, Tosse Seca"
                disabled={type === "schedule"}
              />
            </div>
          </>
        )}

        {type === "cancel" && (
          <CustomFormField
            fieldType={FormFieldType.TEXTAREA}
            control={form.control}
            name="cancellationReason"
            label="Reason for cancellation"
            placeholder="Urgent meeting came up"
          />
        )}

        <SubmitButton
          isLoading={isLoading}
          className={`${type === "cancel" ? "shad-danger-btn" : "shad-primary-btn"} w-full`}
        >
          {buttonLabel}
        </SubmitButton>
      </form>
    </Form>
    </>
  );
};
