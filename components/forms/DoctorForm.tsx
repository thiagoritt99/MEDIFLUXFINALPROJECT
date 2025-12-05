"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { DoctorFormValidation } from "@/lib/validation";

import "react-datepicker/dist/react-datepicker.css";

import CustomFormField, { FormFieldType } from "./CustomFormField";
import SubmitButton from "../SubmitButton";
import { Form } from "../ui/form";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorForm = ({
  doctorId,
  name,
  email,
  phone
}: {
  setOpen?: Dispatch<SetStateAction<boolean>>;
  doctorId?: string;
  name?: string,
  email?: string,
  phone?: string,
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof DoctorFormValidation>>({
    resolver: zodResolver(DoctorFormValidation),
    defaultValues: {
      name: name || "",
      email: email || "",
      phone: phone || "",
    },
  });

  const onSubmit = async (values: z.infer<typeof DoctorFormValidation>) => {  
    setIsLoading(true);
    const doctorData = {
      name: values.name || '',
      email: values.email || '',
      phone: values.phone || '',
    };
  
    try {
      if (!doctorId) {
        // Create a new doctor
        const response = await axios.post(`/api/doctors`, doctorData);
        const newDoctorId = response.data.id;
  
        if (newDoctorId) {
          router.refresh();
        }
      } else {
        // Update an existing doctor
        if (doctorId) {
          await axios.put(`/api/doctors/${doctorId}`, {
            doctorId, 
            ...doctorData
          });
        }
      }
      toast.success('Médico Criado com Sucesso!')
      router.refresh();
    } catch (error) {
      toast.error('Houve um Erro na Criaçao do Médico')  
      console.error(error);
    } finally {
      router.refresh();
      setIsLoading(false);
    }
  };
  

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 space-y-6">
          <section className="mb-12 space-y-4">
            <h1 className="header">Cria um Médico</h1>
            <p className="text-dark-700">
              Preencha com as Informaçoes do Médico
            </p>
          </section>

            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="name"
              label="Nome do Médico"
              placeholder={name || "Nome do Médico"}
            />
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="email"
              label="CRM do Médico"
              placeholder={email || "00000000/00"}

            />
          <CustomFormField
            fieldType={FormFieldType.INPUT}
            control={form.control}
            name="phone"
            label="Telefone de Contato"
            placeholder={phone || "Telefone de Contato"}
            />

        <SubmitButton
          isLoading={isLoading}
          className="shad-primary-btn w-full"
        >
          Criar
        </SubmitButton>
      </form>
    </Form>
  );
};
