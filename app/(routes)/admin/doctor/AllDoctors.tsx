'use client'

import React, { useState } from 'react';
import BackButton from '@/components/BackButton';
import { StatCard } from '@/components/StatCard';
import { DataTable } from '@/components/table/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import CustomFormField, { FormFieldType } from '@/components/forms/CustomFormField';

interface AllDoctorProps {
  columns: ColumnDef<{
    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
  }>[];
  doctorCount: number;
  doctors: any;
}

import { FormProvider } from 'react-hook-form';
import Main from '@/components/Elements/Main';

const AllDoctor: React.FC<AllDoctorProps> = ({ doctorCount, doctors, columns }) => {
  const [filteredData, setFilteredData] = useState(doctors);
  const router = useRouter();
  const methods = useForm();
  const { control, watch } = methods;
  const searchQuery = watch('searchQuery', '');

  React.useEffect(() => {
    const handleSearch = (query: string) => {
      const lowercasedQuery = query.toLowerCase();
      const filtered = doctors.filter((item: any) =>
        item.name.toLowerCase().includes(lowercasedQuery)
      );
      setFilteredData(filtered);
    };

    handleSearch(searchQuery);
  }, [searchQuery, doctors])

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
              <h1 className="header">Todos os Médicos 👨‍⚕️</h1>
              <p className="text-dark-700">
                Gerencie todas os Médicos aqui
              </p>
            </div>
          </section>
          <section className="md:flex w-full justify-between gap-5 grid grid-cols-2 xl:gap-10">
            <StatCard
              type="scheduled"
              count={doctorCount}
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
                  placeholder="Pesquise por Nome"
                  label="Pesquisar Médico"
                  {...field}
                />
              )}
            />
          </section>
          <DataTable columns={columns} data={filteredData} />
        </Main>
    </FormProvider>
  );
};

export default AllDoctor;
