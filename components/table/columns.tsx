"use client";

import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import { formatDateTime } from "@/lib/utils";

import { StatusBadge } from "../StatusBadge";
import Link from "next/link";
import { Appointment } from '@prisma/client';
import { Status } from "@/types";
import { DeleteModal } from "../models/DeleteModel";
import { TriggerModal } from "../models/TriggerModel";

export const columns: ColumnDef<Appointment>[] = [

  {
    id: "patientName",
    accessorKey: "patientName",
    header: "Paciente",
    cell: ({ row }) => {
      const appointment = row.original;
      const url = `/patients/details/${appointment.userId}`;
      return (
        <Link href={url}>
        <p className="text-14-medium py-3 px-3 rounded-2xl min-w-40 max-w-40 scrollable-link hover:bg-slate-800/50">
        <span className="scrollable-text">
          {appointment.patientName}
        </span>
        </p>
      </Link>
      );
    },
  },
  {
    id: "status",
    accessorKey: "status",
    header: () => <div className="text-center mx-auto">Status</div>,
    cell: ({ row }) => {
      const appointment = row.original;
      return (
        <div className="min-w-[115px]">
          <StatusBadge status={appointment.status as Status} />
        </div>
      );
    },
  },
  {
    accessorKey: "schedule",
    header: "Data da Consulta",
    cell: ({ row }) => {
      const appointment = row.original;
      return (
        <p className="text-14-regular text-nowrap">
          {formatDateTime(appointment.schedule).dateTime}
        </p>
      );
    },
  },
  {
    accessorKey: "specialtyName",
    header: "Especialidade",
    cell: ({ row }) => {
      const specialty = row.original;
      return (
        <div className="flex items-center gap-3">
          <p className="whitespace-nowrap">
            {specialty?.specialtyName}
          </p>
        </div>
      );
    },
  },
  {
    accessorKey: "doctorName",
    header: "Médico",
    cell: ({ row }) => {
      const doctor = row.original;
      return (
        <div className="flex items-center gap-3 mr-5">
          <Image
            src={'/assets/images/dr-green.png'}
            alt="doctor"
            width={100}
            height={100}
            className="size-7"
          />
          <p className="whitespace-nowrap">Dr. {doctor?.doctorName}</p>
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => <div className="pl-4 text-center mx-auto">Ações</div>,
    cell: ({ row }) => {
      const appointment = row.original;
      return (
        <div className="flex gap-1">
          <TriggerModal
            patientId={appointment.patientId}
            userId={appointment.userId}
            appointment={appointment}
            appointmentType="schedule"
            label="Confirmar"
          />
          <TriggerModal
            patientId={appointment.patientId}
            userId={appointment.userId}
            appointment={appointment}
            appointmentType="cancel"
            label="Cancelar"
          />
          <DeleteModal
          entityId={appointment.id}
          name={appointment.patientName || ''}
          entityType="appointment"
          />
        </div>
      );
    },
  },
];
