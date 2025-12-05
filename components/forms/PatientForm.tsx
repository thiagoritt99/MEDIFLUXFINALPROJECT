"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import axios from "axios";

import { Form } from "@/components/ui/form";
import { UserFormValidation } from "@/lib/validation";

import CustomFormField, { FormFieldType } from "./CustomFormField";
import SubmitButton from "../SubmitButton";

export const PatientForm = ({
  setOpen,
}: {
  setOpen?: (open: boolean) => void;
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof UserFormValidation>>({
    resolver: zodResolver(UserFormValidation),
    defaultValues: {
      cpf: "",
      rg: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof UserFormValidation>) => {
    setIsLoading(true);

    try {
      console.log("➡️ ENVIANDO DADOS:", values);

      const response = await axios.post("/api/register", values);
      const { existingUser, created } = response.data;

      console.log("➡️ RESPOSTA API:", response.data);

      // fechar modal
      if (setOpen) setOpen(false);

      // se o paciente é novo
      if (created) {
        router.push(`/patients/${existingUser.id}/register`);
        return;
      }

      // se já existe
      router.push(`/patients/details/${existingUser.id}`);
      
    } catch (error: any) {
      console.error("❌ ERRO AO BUSCAR/CRIAR PACIENTE:", error);

      alert(
        error?.response?.data?.message ||
        "Ocorreu um erro ao tentar buscar/criar o paciente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex-1 space-y-6"
      >
        {/* Cabeçalho */}
        <section className="mb-12 space-y-4">
          <h1 className="header">Buscar ou Criar Paciente</h1>
          <p className="text-dark-700">
            Digite o CPF ou CNPJ do paciente para iniciar.
          </p>
        </section>

        {/* Campo CPF / CNPJ */}
        <CustomFormField
          fieldType={FormFieldType.CPF_INPUT}
          control={form.control}
          name="cpf"
          label="CPF / CNPJ"
          placeholder="000.000.000-00"
          iconSrc="/assets/icons/user.svg"
          iconAlt="user"
        />

        <SubmitButton isLoading={isLoading}>Iniciar</SubmitButton>
      </form>
    </Form>
  );
};
