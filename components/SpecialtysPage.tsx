import React from 'react';
import { Specialty } from '@prisma/client';

export const SpecialtyPage = ({
  specialties,
  onClick,
}: {
  specialties: Specialty[]
  onClick: (specialty: Specialty) => void;
}) => {

  if (specialties.length === 0){
    return <p>Nenhuma Especialidade Encontrada</p>;
  }

  return (
    <main className="border border-500-neutral rounded-xl p-4 max-h-[55vh] overflow-y-auto">
      {specialties.map((specialty) => (
        <div key={specialty.id} onClick={() => onClick(specialty)}className="flex-1 my-5 border border-neutral-500 rounded-lg p-1 hover:bg-dark-300 cursor-pointer flex justify-between">
            <div className='text-neutral-500 text-xs font-light'>
            <h1 className="text-lg text-white">
              {specialty.name}
            </h1>
            {specialty.description}
            </div>
            <div className='text-end text-sm'>
            Valor:<br/>
            R${specialty.price}.00
            </div>
          </div>
      ))}
    </main>
  );
};
