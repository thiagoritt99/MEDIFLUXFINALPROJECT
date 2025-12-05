'use client'

import React, { useState } from 'react';
import BackButton from '@/components/BackButton';
import { StatCard } from '@/components/StatCard';
import { DataTable } from '@/components/table/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import CustomFormField, { FormFieldType } from '@/components/forms/CustomFormField';

interface AllPatientsProps {
  columns: ColumnDef<{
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
  }>[];
  patientCount: number;
  patients: any;
}

import { FormProvider } from 'react-hook-form';
import Main from '@/components/Elements/Main';
import { PatientChart } from '@/components/charts/PatientChart';
import { AgeChart } from '@/components/charts/AgeChart';

const AllPatients: React.FC<AllPatientsProps> = ({ patientCount, patients, columns }) => {
  const [filteredData, setFilteredData] = useState(patients);
  const router = useRouter();
  const methods = useForm();
  const { control, watch } = methods;
  const searchQuery = watch('searchQuery', '');

  React.useEffect(() => {
    const handleSearch = (query: string) => {
      const lowercasedQuery = query.toLowerCase();
      const filtered = patients.filter((item: any) =>
        item.cpf.toLowerCase().includes(lowercasedQuery) ||
        item.rg.toLowerCase().includes(lowercasedQuery) ||
        item.name.toLowerCase().includes(lowercasedQuery)
      );
      setFilteredData(filtered);
    };

    handleSearch(searchQuery);
  }, [searchQuery, patients])


  return (
    <FormProvider {...methods}>
        <Main>
          <BackButton
            className='left-0 mr-auto'
            arrow
            onClick={() => router.back()}
          />
          <section className="w-full space-y-4 flex">
            <div>
              <h1 className="header">Todos os Pacientes 👤</h1>
              <p className="text-dark-700">
                Gerencie todas os pacientes aqui
              </p>
            </div>
          </section>
          <section className="md:flex w-full justify-between gap-5 grid grid-cols-2 xl:gap-10">
            <StatCard
              type="scheduled"
              count={patientCount}
              label="Todos os Pacientes que ja se Consultaram"
              icon={"/assets/icons/user.svg"}
            />
          </section>
          <section className='w-1/2 text-center'>
            <Controller
              control={control}
              name="searchQuery"
              render={({ field }) => (
                <CustomFormField
                  control={control}
                  fieldType={FormFieldType.INPUT}
                  placeholder="Pesquise por Nome, CPF ou RG"
                  label="Pesquisar Paciente"
                  {...field}
                />
              )}
            />
          </section>
          <DataTable columns={columns} data={filteredData} />
        </Main>
        <PatientChart patients={patients || null}/>
        <div className='m-1 border border-neutral-500 rounded-xl pb-12'>
          <AgeChart patients={patients || null} />
            </div>
    </FormProvider>
  );
};

export default AllPatients;
