'use client'

import { ColumnDef } from '@tanstack/react-table';
import { DeleteModal } from '../models/DeleteModel';
import { TriggerModal } from '../models/TriggerModel';

type DoctorData = {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
};

export const doctorColumns: ColumnDef<DoctorData>[] = [
    {
      accessorKey: "createdAt",
      header: "Adcionado Em",
      cell: ({ row }) => (
        <p className="text-14-medium">
          {row.getValue('createdAt') ? new Date(row.getValue('createdAt')).toLocaleDateString() : "N/A"}
        </p>
      ),
    },
    {
      accessorKey: "name",
      header: "Nome",
      cell: ({ row }) => {
        const doctor = row.original;
        return (
          <TriggerModal
            className="hover:bg-dark-200/50 font-medium rounded-xl cursor-pointer p-2"
            label={doctor.name}
            text
            doctorType='view'
            doctorId={doctor.id}
            name={doctor.name}
            email={doctor.email}
            phone={doctor.phone}
           />
        )
        }
    },
    {
      accessorKey: "phone",
      header: "Telefone",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('phone')}</p>,
    },
    {
      accessorKey: "gender",
      header: "Gênero",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('gender')}</p>,
    },
    {
      accessorKey: "email",
      header: "E-mail",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('email')}</p>,
    },
    {
      accessorKey: "updatedAt",
      header: "Ultima Atualização",
      cell: ({ row }) => (
        <p className="text-14-medium">
          {row.getValue('updatedAt') ? new Date(row.getValue('updatedAt')).toLocaleDateString() : "N/A"}
        </p>
      ),
    },
    {
      id: "actions",
      header: () => <div className="text-center mx-auto">Ações</div>,
      cell: ({ row }) => {
        const doctor = row.original;
        return (
          <div className="flex gap-2 justify-center text-center">
            <TriggerModal
            className="hover:bg-dark-200/50 text-green-500 font-medium rounded-xl cursor-pointer p-2"
            label='Editar Informações'
            text
            doctorType='edit'
            doctorId={doctor.id}
            name={doctor.name}
            email={doctor.email}
            phone={doctor.phone}
           />
            <DeleteModal
            entityType="doctor"
            entityId={doctor.id} 
            name={doctor.name}
            />
          </div>
        );
      }
    }
  ];
  