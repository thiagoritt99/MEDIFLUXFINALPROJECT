"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SpecialtyFormValidation } from "@/lib/validation";

import "react-datepicker/dist/react-datepicker.css";

import CustomFormField, { FormFieldType } from "./CustomFormField";
import SubmitButton from "../SubmitButton";
import { Form } from "../ui/form";
import axios from "axios";
import { Specialty } from "@prisma/client";
import Loading from "@/app/loading";

export const SpecialtyForm = ({
  specialtyId,
  name,
  description,
  price,
  cost,
  specialty,
  onEditClick
}: {
  setOpen?: Dispatch<SetStateAction<boolean>>;
  specialtyId?: string;
  name?: string;
  description?: string;
  price?: string;
  cost?: string;
  specialty?: Specialty
  onEditClick: (specialtyId?: string) => void;
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof SpecialtyFormValidation>>({
    resolver: zodResolver(SpecialtyFormValidation),
    defaultValues: {
      name: name || "",
      description: description || "",
      price: price || "",
      cost: cost || "",
    },
  });

  const onSubmit = async (values: z.infer<typeof SpecialtyFormValidation>) => {  
    setIsLoading(true);
    const specialtyData = {
      name: values.name || '',
      description: values.description || '',
      price: values.price || '',
      cost: values.cost || '',
    };
  
    try {
      if (!specialtyId) {
        // Create a new specialty
        const response = await axios.post("/api/specialtys", specialtyData);
        const newSpecialtyId = response.data.id;
        if (newSpecialtyId) {
          onEditClick('')
          router.refresh();
        }
      } else {
        // Update an existing specialty
        if (specialtyId) {
          await axios.put(`/api/specialtys/${specialtyId}`, {
            specialtyId, ...specialtyData});
        }
        onEditClick('')
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if(isLoading) {
    return <Loading/>
  }

  return (
    <>
    <button className="hidden" onClick={() => onEditClick('')}/>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 space-y-4">
        <section className="mb-8 space-y-4">
          <h1 className="header">{specialtyId ? "Editar Especialidade" : "Criar Especialidade"}</h1>
          <p className="text-dark-700">
            {specialtyId ? "Atualize os detalhes da Especialidade" : "Preencha os detalhes da nova Especialidade"}
          </p>
        </section>
        <CustomFormField
          fieldType={FormFieldType.INPUT}
          control={form.control}
          name="name"
          label="Nome da Especialidade"
          placeholder={specialty?.name || "Cardiologista"}
        />
        <CustomFormField
          fieldType={FormFieldType.INPUT}
          control={form.control}
          name="description"
          label="Descrição"
          placeholder={specialty?.description || "Descrição da Especialidade"}
        />
        <CustomFormField
          fieldType={FormFieldType.INPUT}
          control={form.control}
          name="price"
          label="Preço"
          placeholder={specialty?.price || "50"}
        />
        <CustomFormField
          fieldType={FormFieldType.INPUT}
          control={form.control}
          name="cost"
          label="Custo"
          placeholder={specialty?.cost || "10"}
        />
        <SubmitButton
          isLoading={isLoading}
          className="shad-primary-btn w-full"
        >
          {specialtyId ? "Atualizar" : "Criar"}
        </SubmitButton>
      </form>
    </Form>
    </>
  );
};
