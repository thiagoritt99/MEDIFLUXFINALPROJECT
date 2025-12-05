// SpecialtyDetails.tsx
import Loading from "@/app/loading";
import { Specialty } from "@prisma/client";
import { Pencil, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export const SpecialtyDetails = ({
  specialty,
  onBackClick,
  onEditClick
}: {
  onBackClick: () => void;
  onEditClick: (specialtyId?: string) => void;
  specialty?: Specialty;
}) => {
  const specialtyId = specialty?.id;
  const price = parseFloat(specialty?.price || "0");
  const cost = parseFloat(specialty?.cost || "0");
  const profit = price - cost;

  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();
  
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/specialtys/${specialtyId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete specialty');
      }
      toast.success('Especialidade Apagada com Sucesso');
      onBackClick();
      router.refresh();
    } catch (error) {
      console.error('Error deleting specialty:', error);
      toast.error('Esta Especialidade esta sendo usada por alguma Consula.');
      toast.error('Apague a Consulta para apagar esta Especialidade.');

    } finally {
      setIsDeleting(false);
    }
  };

  if (isDeleting) {
    return <Loading />;
  }

  return (
    <main>
      <div className="ml-1 text-xs font-thin text-neutral-500 -mb-1">
        {specialty?.id}
      </div>
      <div className="flex-1 space-y-6">
        <section className="space-y-4">
          <h1 className="header flex">
            {specialty?.name}
            <div className="right-0 ml-auto">
              <button onClick={() => onEditClick(specialtyId)}
                className="flex text-sm font-light ml-auto pb-5">
                <Pencil size={25} className="p-1" /> Editar
              </button>
              <button onClick={handleDelete} className="text-red-500 border border-neutral-500 p-1 rounded-full hover:bg-neutral-600 cursor-pointer">
                <Trash2Icon size={30} />
              </button>
            </div>
          </h1>
          <div>
            <p className="text-dark-700">
              Detalhes da Especialidade
            </p>
          </div>
        </section>
        {specialty?.description &&
          <div className="text-neutral-500">
            Descrição:
            <div className="font-medium text-white">
              {specialty?.description}
            </div>
          </div>
        }
        <div className="text-neutral-500">
          Preço/Custo
          <div className="border border-neutral-700 rounded-md p-2 text-white font-medium text-center">
            R${specialty?.price}.00 <span className="px-5">|</span> R${specialty?.cost}.00
          </div>
          <div className="justify-between flex">
            <p>Lucro:</p><p> R${profit}.00</p>
          </div>
        </div>
      </div>
      <button onClick={onBackClick} className="mt-5 -mb-1 rounded-lg border border-neutral-500 text-center justify-center w-full p-1">
        Voltar
      </button>
    </main>
  );
};
