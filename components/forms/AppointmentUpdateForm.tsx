"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { SelectItem } from "@/components/ui/select";
import { UpdateAppointmentSchema } from "@/lib/validation";
import { Appointment, Doctor, Specialty } from "@prisma/client";

import "react-datepicker/dist/react-datepicker.css";

import CustomFormField, { FormFieldType } from "./CustomFormField";
import SubmitButton from "../SubmitButton";
import { Form } from "../ui/form";
import axios from "axios";
import { Button } from "../ui/button";
import { CalendarCheck, CheckCheckIcon, Hourglass, Trash2Icon, X } from "lucide-react";
import BackButton from "../BackButton";
import { toast } from "react-toastify";

export const AppointmentUpdateForm = ({
  patientName,
  appointment,
  specialty,
  doctor
}: {
  patientName: string;
  appointment: Appointment;
  specialty: Specialty[]
  doctor: Doctor[];
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof UpdateAppointmentSchema>>({
    resolver: zodResolver(UpdateAppointmentSchema),
    defaultValues: {
      doctorName: doctor.length > 0 ? doctor[0].name : "",
      doctorId: appointment?.doctorId || "",
      specialtyName: specialty.length > 0 ? specialty[0].name : "",
      specialtyId: appointment?.specialtyId || "",
      schedule: appointment
       ? new Date(appointment?.schedule!)
        : new Date(Date.now()),
      reason: appointment.reason || "",
      note: appointment.note || "",
      cancellationReason: appointment.cancellationReason || "",
    },
  });
  

  const onSubmit = async (values: z.infer<typeof UpdateAppointmentSchema>) => {  
    setIsLoading(true);
    const selectedDoctor = doctor.find(doc => doc.id === values.doctorId);
    const selectedSpecialty = specialty.find(spec => spec.id === values.specialtyId);

    let newStatus;
    if (appointment.status === "pending") {
      newStatus = "scheduled";
    } else {
      newStatus = "completed";
    }

    const updatedAppointment = {
      appointmentId: appointment.id,
      specialtyId: appointment.specialtyId,
      specialtyName: selectedSpecialty ? selectedSpecialty.name : '',
      doctorName: selectedDoctor ? selectedDoctor.name : '',
      doctorId: appointment.doctorId,
      schedule: new Date(appointment.schedule),
      status: newStatus,
      note: values.note,
      cancellationReason: appointment.cancellationReason,
    };

    try {
      await axios.post(`/api/appointments/${appointment.id}`, updatedAppointment);
      router.back();
    } catch (error) {
      console.error('Error updating appointment:', error);
    } finally {
      setIsLoading(false);
    }
  };


  const [isDeleting, setIsDeleting] = useState(false);
  
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/appointments/${appointment.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete appointment');
      }
      toast.success('Especialidade Apagada com Sucesso');
      router.refresh();
    } catch (error) {
      console.error('Error deleting specialty:', error);
      toast.error('Esta Especialidade esta sendo usada por alguma Consula.');
      toast.error('Apague a Consulta para apagar esta Especialidade.');

    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <BackButton 
      onClick={() => router.back()}
      arrow
      className="max-w-fit mb-2"
      />
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 space-y-6">
        <section className="mb-12 space-y-4">
          <h1 className="header">Consulta com o Paciente <br />
          {patientName}<br/>
          </h1>
          <p className="text-nautral-500">
            Consulta foi marcada para dia <br/>
            <span className="text-dark-700 text-xl">
              {appointment.schedule.toLocaleDateString('pt-BR')}
            </span>
          </p>
        </section>
        <div>
          {appointment.status === "completed" && 
          <div className="text-2xl text-green-500 flex">
            <CheckCheckIcon className="m-1"/> 
            Completa
          </div>
            }
            {appointment.status === "scheduled" && 
          
              <div className="text-2xl text-yellow-500 flex justify-between">
            <div className="flex">
            <CalendarCheck className="m-1"/> 
                  Marcada
              </div>
              <button onClick={handleDelete} className="text-red-500 border border-neutral-500 p-1 rounded-full hover:bg-neutral-600 cursor-pointer">
                <Trash2Icon size={30} />
              </button>
              </div>
           
            }
            {appointment.status === "pending" && 
          <div className="text-2xl text-blue-500 flex justify-between">
            <div className="flex">
            <Hourglass className="m-1"/> 
            Pendente
          </div>

          <button onClick={handleDelete} className="text-red-500 border border-neutral-500 p-1 rounded-full hover:bg-neutral-600 cursor-pointer">
                <Trash2Icon size={30} />
              </button>
          </div>
            }
            {appointment.status === "cancelled" && 
          <div className="text-2xl text-red-500 flex">
            <div className="flex">
            <X className="m-1"/> 
            Cancelled
            </div>
          <button onClick={handleDelete} className="text-red-500 border border-neutral-500 p-1 rounded-full hover:bg-neutral-600 cursor-pointer">
                <Trash2Icon size={30} />
              </button>
          </div>
            }
        </div>

        <div className="flex-col gap-6 xl:flex-row">
          <CustomFormField
            fieldType={FormFieldType.DATE_PICKER}
            control={form.control}
            name="schedule"
            label="Data da Consulta"
            showTimeSelect
            dateFormat="dd/MM/yyyy  -  hh:mm aa"
            disabled={appointment.status === "scheduled" || appointment.status === "completed" || appointment.status === "cancelled"}
            />
          <CustomFormField
            fieldType={FormFieldType.SELECT}
            control={form.control}
            name="doctorName"
            label="Médico"
            placeholder="Escolha um Médico"
            disabled={appointment.status === "scheduled" || appointment.status === "completed" || appointment.status === "cancelled"}
            >
            {doctor.map((doctor, i) => (
              <SelectItem key={doctor.name + i} value={doctor.name || "Nenhum"}>
                <div className="flex items-center gap-2">
                  <Image
                    src={doctor.image || '/assets/images/dr-green.png'}
                    width={32}
                    height={32}
                    alt="doctor"
                    className="rounded-full border border-dark-500"
                  />
                  <p>{doctor.name}</p>
                </div>
              </SelectItem>
            ))}
          </CustomFormField>

          <CustomFormField
              fieldType={FormFieldType.SELECT}
              control={form.control}
              name="specialtyName"
              label="Especialidade"
              placeholder="Escolha uma Especialidade"
              disabled={appointment.status === "scheduled" || appointment.status === "completed" || appointment.status === "cancelled"}
            >
              {specialty.map((specialty, i) => (
                <SelectItem key={specialty.name} value={specialty.name || "Nenhum"}>
                  <div className="flex cursor-pointer items-center gap-2">
                    <p>{specialty.name}</p>
                  </div>
                </SelectItem>
              ))}
            </CustomFormField>

          <CustomFormField
            fieldType={FormFieldType.TEXTAREA}
            control={form.control}
            name="reason"
            label="Motivo da Consulta"
            placeholder="Dor de Cabeça, Febre, Tosse Seca"
            disabled={appointment.status === "scheduled" || appointment.status === "completed" || appointment.status === "cancelled"}
          />
          {appointment.status === "cancelled" &&
            <CustomFormField
            fieldType={FormFieldType.TEXTAREA}
            control={form.control}
            name="cancellationReason"
            label="Motivo do Cancellamento"
            placeholder="Paciente teve uma reunião inesperada"
            disabled
          />
          }
            {appointment.status === "scheduled" &&
            <CustomFormField
            fieldType={FormFieldType.TEXTAREA}
            control={form.control}
            name="note"
            label="Comentários do Médico"
            placeholder="Paciente Apresenta Melhora Desde a Última Consulta"
          />
          }
        </div>
        {appointment.status === "completed" || appointment.status === "cancelled" ? (
        <Button
          className="shad-primary-btn w-full"
          onClick={() => router.back()}>
          Voltar
        </Button>
        ) : (
          <SubmitButton
          isLoading={isLoading}
          className="shad-primary-btn w-full">
          {appointment.status === "scheduled" && "Finalizar Consulta"}
          {appointment.status === "pending" && "Confirmar Consulta"}
        </SubmitButton>
        )
        }

      </form>
    </Form>
    </>
  );
};
