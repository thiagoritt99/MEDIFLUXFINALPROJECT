"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

type EntityType = 'doctor' | 'appointment' | 'patient';

interface DeleteModalProps {
  entityType: EntityType;
  entityId?: string;
  name: string;
  userId?: string;
}

export const DeleteModal = ({
  entityType,
  entityId,
  name,
  userId,
}: DeleteModalProps) => {
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      let url: string;
      let successMessage: string;
      let errorMessage: string;

      switch (entityType) {
        case 'doctor':
          url = `/api/doctors/${entityId}`;
          successMessage = 'Médico apagado com sucesso';
          errorMessage = 'Este médico está sendo usado por alguma consulta. Apague a consulta para apagar este médico.';
          break;
        case 'appointment':
          url = `/api/appointments/${entityId}`;
          successMessage = 'Consulta apagada com sucesso';
          errorMessage = 'Erro ao apagar a consulta.';
          break;
        case 'patient':
          url = `/api/patients/${entityId}?userId=${userId}`;
          successMessage = 'Paciente apagado com sucesso';
          errorMessage = 'Este paciente tem consultas ativas. Apague as consultas para apagar este paciente.';
          break;
        default:
          throw new Error('Tipo de entidade não suportado');
      }

      const response = await fetch(url, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(errorMessage);
      }
      router.refresh();
      toast.success(successMessage);
    } catch (error:any) {
      console.error('Error deleting entity:', error);
      toast.error(error.message || 'Erro ao apagar a entidade.');
    } finally {
      router.refresh();
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="hover:bg-dark-200/50 text-red-500 rounded-xl p-2 mt-1">
          Apagar
        </button>
      </DialogTrigger>
      <DialogContent className="shad-dialog sm:max-w-md">
        <DialogHeader className="mb-4 space-y-3">
          <DialogTitle>
            Apagar {entityType === 'doctor' ? 'Médico' : entityType === 'appointment' ? 'Consulta' : 'Paciente'}?
          </DialogTitle>
          <DialogDescription>
            Pressione Cancelar para Voltar
          </DialogDescription>
        </DialogHeader>
        <div>
          <div>
            {entityType === 'doctor' ? (
              <>O Médico <span className="font-bold text-lg">{name}</span> vai ser apagado</>
            ) : entityType === 'appointment' ? (
              <>A Consulta do Paciente <span className="font-bold text-lg">{name}</span> vai ser apagada</>
            ) : (
              <>O Paciente <span className="font-bold text-lg">{name}</span> vai ser apagado</>
            )}
          </div>
          <p className="text-neutral-500 text-sm">Tem certeza que quer apagar?</p>
          <button className="hover:bg-dark-200/50 rounded-xl p-2 mt-5">Cancelar</button>
          <button
            onClick={handleDelete}
            className="hover:bg-dark-200/50 text-red-500 rounded-xl p-2 mt-5"
            disabled={isDeleting}
          >
            {isDeleting ? 'Apagando...' : 'Apagar'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
