"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

import { DoctorForm } from "../forms/DoctorForm";
import { DoctorDetails } from "../DoctorDetails";
import { Stethoscope } from "lucide-react";

type TriggerModalProps = {
  className?: string;
  label: string;
  text?: boolean;
  doctorType: "view" | "edit";
  doctorId: string;
  name: string;
  email: string;
  phone: string;
};

export const TriggerModal = ({
  className,
  label,
  text,
  doctorType,
  doctorId,
  name,
  email,
  phone,
}: TriggerModalProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Botão que abre o modal */}
      <DialogTrigger asChild>
        <button className={className}>
          {text ? label : <Stethoscope />}
        </button>
      </DialogTrigger>

      {/* Conteúdo do modal */}
      <DialogContent className="shad-dialog sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{label}</DialogTitle>
          <DialogDescription>
            {doctorType === "view"
              ? "Visualização de informações do médico"
              : "Editar informações do médico"}
          </DialogDescription>
        </DialogHeader>

        {doctorType === "view" ? (
          <DoctorDetails
            doctorId={doctorId}
            name={name}
            email={email}
            phone={phone}
          />
        ) : (
          <DoctorForm
            doctorId={doctorId}
            name={name}
            email={email}
            phone={phone}
            setOpen={setOpen}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};