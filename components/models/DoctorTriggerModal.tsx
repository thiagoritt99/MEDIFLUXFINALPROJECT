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
import { Stethoscope } from "lucide-react";

export const DoctorTriggerModal = ({ isExpanded }: { isExpanded?: boolean }) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div
          className={`relative flex items-center h-12 shadow-lg bg-dark-300 text-blue-500 
            hover:bg-blue-500 hover:text-dark-200 rounded-3xl cursor-pointer group mx-auto my-2 
            transition-all duration-300 ease-in-out 
            ${isExpanded ? "w-full md:w-64 justify-between" : "w-16 justify-center"}`
          }
        >
          <button>
            <div className={`flex items-center justify-center h-full ${isExpanded ? "pl-5" : "mx-auto"}`}>
              <Stethoscope />
            </div>

            <span
              className={`absolute left-14 p-2 px-4 rounded-xl text-white text-lg font-bold 
                transition-transform duration-300 origin-left bottom-1 text-nowrap
                ${isExpanded ? "scale-100" : "scale-0 group-hover:scale-100 group-hover:bg-dark-500 group-hover:ml-4"}`
              }
            >
              Criar Médico
            </span>
          </button>
        </div>
      </DialogTrigger>

      <DialogContent className="shad-dialog sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Criar Médico</DialogTitle>
          <DialogDescription>
            Preencha com as informações do médico.
          </DialogDescription>
        </DialogHeader>

        <DoctorForm
          doctorId={undefined}
          name=""
          email=""
          phone=""
          setOpen={setOpen}
        />
      </DialogContent>
    </Dialog>
  );
};
