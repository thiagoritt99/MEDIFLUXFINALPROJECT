"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Form, FormControl } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  GenderOptions,
  PatientFormDefaultValues,
} from "@/constants";
import { PatientFormValidation } from "@/lib/validation";

import "react-datepicker/dist/react-datepicker.css";
import "react-phone-number-input/style.css";
import CustomFormField, { FormFieldType } from "./CustomFormField";
import SubmitButton from "../SubmitButton";
import { User, Patient } from "@prisma/client";
import axios from "axios";
import BackButton from "../BackButton";

const RegisterForm = ({ 
  currentUser,
  currentPatient
 }: { currentPatient: Patient, currentUser: User }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof PatientFormValidation>>({
    resolver: zodResolver(PatientFormValidation),
    defaultValues: {
      ...PatientFormDefaultValues,
      cpf: currentUser.cpf,
      rg: currentUser.rg,
      userId: currentUser.id,
      name: currentPatient?.name,
      email: currentPatient?.email,
      phone: currentPatient?.phone,
      birthDate: currentPatient?.birthDate || undefined,
      gender: currentPatient?.gender || 'Outro',
      address: currentPatient?.address || '',
      occupation: currentPatient?.occupation || '',
      emergencyContactName: currentPatient?.emergencyContactName || '',
      emergencyContactNumber: currentPatient?.emergencyContactNumber || '',
      doctorName: currentPatient?.doctorName || '',
      insuranceProvider: currentPatient?.insuranceProvider || '',
      insurancePolicyNumber: currentPatient?.insurancePolicyNumber || '',
      allergies: currentPatient?.allergies || '',
      currentMedication: currentPatient?.currentMedication || '',
      familyMedicalHistory: currentPatient?.familyMedicalHistory || '',
      pastMedicalHistory: currentPatient?.pastMedicalHistory || '',
    },
  });

  const onSubmit = async (values: z.infer<typeof PatientFormValidation>) => {  
  setIsLoading(true);

    let formData = values
    try {
      console.log(formData);
      try {
        await axios.post('/api/patients', formData, {

        })
        .then((response:any) => {
          const newUserId = response.data.id;
  
          router.push(`/patients/${newUserId}/new-appointment`);
          setIsLoading(false);
        })
        .catch((error:any) => {
          console.error(error);
        });
      } catch (error) {
        console.error(error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <BackButton
      onClick={() => router.back()}
      arrow
      className="max-w-fit mb-4"
      />
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex-1 space-y-12"
      >
        {currentPatient ? (
          <section className="space-y-4">
          <h1 className="header">
            Bem Vindo {currentPatient?.name && (`${currentPatient?.name}`)}!
          </h1>
          <p className="text-dark-700">Verifique se as informaçoes do {currentPatient?.name} estão de atualizadas.</p>
        </section>
        ) : 
        <section className="space-y-4">
        <h1 className="header">Bem Vindo 👋</h1>
        <p className="text-dark-700">Preencha as informações do paciente.</p>
      </section>
        }

        <section className="space-y-6">
          <div className="mb-9 space-y-1">
            <h2 className="sub-header">Informação Pessoal</h2>
          </div>
          <div  className="flex gap-2">          
          <CustomFormField
            fieldType={FormFieldType.CPF_INPUT}
            control={form.control}
            name=""
            label="Número do CPF/CNPJ"
            placeholder={currentUser.cpf}
            iconSrc="/assets/icons/user.svg"
            iconAlt="user"
            disabled
            
          />
          </div>
          <CustomFormField
            fieldType={FormFieldType.INPUT}
            control={form.control}
            label="Nome do Paciente"
            name="name"
            placeholder={currentPatient?.name}
            iconSrc="/assets/icons/user.svg"
            iconAlt="user"
          />
          <CustomFormField
            fieldType={FormFieldType.INPUT}
            control={form.control}
            name="email"
            label="Endreço de E-Mail"
            placeholder={currentPatient?.email}
            iconSrc="/assets/icons/email.svg"
            iconAlt="user"
          />
          <CustomFormField
            fieldType={FormFieldType.PHONE_INPUT}
            control={form.control}
            name="phone"
            label="Telefone de Contato"
            placeholder={currentPatient?.phone}
          />
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.DATE_PICKER}
              control={form.control}
              name="birthDate"
              label="Data de Nascimento"
              placeholder={currentPatient?.name}
            />
            <CustomFormField
              fieldType={FormFieldType.SKELETON}
              control={form.control}
              name="gender"
              label="Gênero"
              renderSkeleton={(field) => (
                <FormControl>
                  <RadioGroup
                    className="flex h-11 gap-6 xl:justify-between"
                    onValueChange={field.onChange}
                    defaultValue={currentPatient?.gender || field.value}
                  >
                    {GenderOptions.map((option, i) => (
                      <div key={option + i} className="radio-group">
                        <RadioGroupItem value={option} id={option} />
                        <Label htmlFor={option} className="cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </FormControl>
              )}
            />
          </div>
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="address"
              label="Endereço Completo"
              placeholder={currentPatient?.address || "Av. Paulista 1199 São Paulo, SP"}
              />
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="occupation"
              label="Profissão do Paciente"
              placeholder={currentPatient?.occupation || "Servente de Obra"}
              />
          </div>
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="emergencyContactName"
              label="Nome do Contato de Emergência"
              placeholder={currentPatient?.emergencyContactName || "Pai - Alexandre de Morais"}
              />
            <CustomFormField
              fieldType={FormFieldType.PHONE_INPUT}
              control={form.control}
              name="emergencyContactNumber"
              label="Telefone do Contato de Emergência"
              placeholder={currentPatient?.emergencyContactNumber || ''}
              />
          </div>
        </section>
        <section className="space-y-6">
          <div className="mb-9 space-y-1">
            <h2 className="sub-header">Informação Médica</h2>
          </div>
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="insuranceProvider"
              label="Proveador de Seguro"
              placeholder={currentPatient?.insuranceProvider || "Escudo Azul"}
              />
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="insurancePolicyNumber"
              label="Número do Seguro"
              placeholder={currentPatient?.insurancePolicyNumber || "000.000/00"}
              />
          </div>
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="allergies"
              label="Paciente tem alguma alergia?"
              placeholder={currentPatient?.allergies || "Amendoim, Ovos"}
              />
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="currentMedication"
              label="Paciente toma Algum Medicamento Controlado?"
              placeholder={currentPatient?.currentMedication || "Ibuprofena 500mg"}
              />
          </div>
          <div className="flex flex-col gap-6 xl:flex-row">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="familyMedicalHistory"
              label="Histórico Familiar Relevante"
              placeholder={currentPatient?.familyMedicalHistory || "Doenças Cardiacas pela parte do pai"}
              />
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="pastMedicalHistory"
              label="Histórico Médico do Paciente"
              placeholder={currentPatient?.pastMedicalHistory || "Cirugia no Joelho em 2015"}
              />
          </div>
        </section>
        <section className="space-y-6">
          <div className="mb-9 space-y-1">
            <h2 className="sub-header">Perguntas Gerais</h2>
          </div>
          <CustomFormField
            fieldType={FormFieldType.CHECKBOX}
            control={form.control}
            name="treatmentConsent"
            label="Esse Atendimento é uma Reconsulta?"
          />
          <CustomFormField
            fieldType={FormFieldType.CHECKBOX}
            control={form.control}
            name="disclosureConsent"
            label="Paciente está Grávida?"
          />
          <CustomFormField
            fieldType={FormFieldType.CHECKBOX}
            control={form.control}
            name="privacyConsent"
            label="Paciente é PCD?"
          />
        </section>
        <SubmitButton isLoading={isLoading}>Salvar e Continuar</SubmitButton>
      </form>
    </Form>
    </>
  );
};

export default RegisterForm;
