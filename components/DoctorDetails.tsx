"use client";

import { Dispatch, SetStateAction } from "react";
import "react-datepicker/dist/react-datepicker.css";

export const DoctorDetails = ({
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
  return (
    <main>
      <div className="flex-1 space-y-6">
          <section className="mb-12 space-y-4">
            <h1 className="header">Dr. {name}</h1>
            <p className="text-dark-700">
              Detalhes do Médico
            </p>
          </section>
          <div className="text-neutral-500">
            Nome do Médico
            <div className="border border-neutral-700 rounded-md p-2 text-white font-medium">
                {name}
            </div>
          </div>
          <div className="text-neutral-500">
            E-Mail do Médico
            <div className="border text-white font-medium border-neutral-700 rounded-md p-2">
                {email}
            </div>
          </div>
          <div className="text-neutral-500">
            Telefone do Médico
            <div className="border border-neutral-700 rounded-md p-2 text-white font-medium">
                {phone}
            </div>
            <div className="text-xs font-thin text-neutral-500 mt-1">
            {doctorId}
          </div>
          </div>
      </div>
    </main>
  );
};
