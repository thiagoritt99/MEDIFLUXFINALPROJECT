'use client'

import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { DeleteModal } from '../models/DeleteModel';

type PatientData = {
  id: string;
  name: string;
  email: string;
  phone: string;
  userId: string;
  cpf: string;
  rg: string;
  gender: string;
  birthDate: Date;
  address: string;
  occupation: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  insuranceProvider: string;
  insurancePolicyNumber: string;
  allergies: string;
  currentMedication: string;
  familyMedicalHistory: string;
  identificationType: string;
  identificationNumber: string;
  identificationDocumentId: string;
  doctorName: string;
  identificationDocumentUrl: string;
  pastMedicalHistory: string;
  createdAt: Date;
  updatedAt: Date;
};

export const patientColumns: ColumnDef<PatientData>[] = [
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
        const patient = row.original;
        const url = `/patients/details/${patient.userId}`;
        return (
          <Link href={url}>
            <p className="text-14-medium py-3 px-5 rounded-2xl min-w-40 max-w-40 scrollable-link hover:bg-slate-800/50">
          <span className="scrollable-text">
            {row.getValue('name')}
          </span>
          </p>
        </Link>
        )
        }
    },
    {
      accessorKey: "phone",
      header: "Telefone",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('phone')}</p>,
    },
    {
      accessorKey: "birthDate",
      header: "Data de Nascimento",
      cell: ({ row }) => (
        <p className="text-14-medium">
          {row.getValue('birthDate') ? new Date(row.getValue('birthDate')).toLocaleDateString() : "N/A"}
        </p>
      ),
    },
    {
      accessorKey: "address",
      header: "Endereço Completo",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('address')}</p>,
    },
    {
      accessorKey: "cpf",
      header: "CPF",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('cpf')}</p>,
    },
    {
      accessorKey: "rg",
      header: "RG",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('rg')}</p>,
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
      accessorKey: "occupation",
      header: "Ocupação",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('occupation')}</p>,
    },
    {
      accessorKey: "emergencyContactName",
      header: "Contato de emergência",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('emergencyContactName')}</p>,
    },
    {
      accessorKey: "emergencyContactNumber",
      header: "Número de emergência",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('emergencyContactNumber')}</p>,
    },
    {
      accessorKey: "insuranceProvider",
      header: "Proveador de Seguro",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('insuranceProvider')}</p>,
    },
    {
      accessorKey: "insurancePolicyNumber",
      header: "Número do Seguro",
      cell: ({ row }) => <p className="text-14-medium">{row.getValue('insurancePolicyNumber')}</p>,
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
      header: () => <div className="text-center">Ações</div>,
      cell: ({ row }) => {
        const patient = row.original;
        const editUrl = `/patients/${patient.userId}/register`;
        return (
          <div className="flex gap-2 justify-center text-center">
            <a href={editUrl} className="hover:bg-dark-200/50 text-green-500 font-semibold rounded-xl p-2">
              Editar Informações
            </a>
            <DeleteModal 
            entityType="patient"
            entityId={patient.id} 
            name={patient.name} 
            userId={patient.userId} />
          </div>
        );
      },
    },
  ];
  