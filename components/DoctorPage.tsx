"use client";

import { Doctor } from "@prisma/client";

export function DoctorPage({
  doctors,
  onClick,
}: {
  doctors: Doctor[];
  onClick: (doctor: Doctor) => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Lista de Médicos</h2>

      <div className="space-y-3">
        {doctors.map((doctor) => (
          <button
            key={doctor.id}
            onClick={() => onClick(doctor)}
            className="w-full border border-neutral-700 p-3 rounded-lg text-white hover:bg-neutral-800 transition"
          >
            <div className="font-semibold">{doctor.name}</div>
            <div className="text-sm text-neutral-400">{doctor.email}</div>
          </button>
        ))}

        {doctors.length === 0 && (
          <p className="text-neutral-400">Nenhum médico cadastrado.</p>
        )}
      </div>
    </div>
  );
}
