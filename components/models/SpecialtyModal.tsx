"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import "react-datepicker/dist/react-datepicker.css";
import { Specialty } from "@prisma/client";
import { ClipboardPlus } from "lucide-react";
import { SpecialtyForm } from "../forms/SpecialtyForm";
import { SpecialtyDetails } from "../SpecialtyDetails";
import { SpecialtyPage } from "../SpecialtysPage";

export const SpecialtyModal = ({
  label,
  isExpanded,
}: {
  label: string;
  isExpanded?: boolean;
}) => {
  const [open, setOpen] = useState(false);

  // modo atual (ver ou editar)
  const [currentType, setCurrentType] = useState<"view" | "edit">("view");

  // tela atual (lista ou detalhes)
  const [viewType, setViewType] = useState<"many" | "one">("many");

  // lista de especialidades (carregada da API)
  const [specialtiesList, setSpecialtiesList] = useState<Specialty[]>([]);

  // especialidade selecionada
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);

  // carregar lista ao abrir modal
  useEffect(() => {
    if (open) {
      const fetchSpecialties = async () => {
        const response = await fetch("/api/specialtys");
        const data = await response.json();
        setSpecialtiesList(data);
      };
      fetchSpecialties();
    }
  }, [open]);

  // selecionar especialidade da lista
  const handleSelectSpecialty = (specialty: Specialty) => {
    setSelectedSpecialty(specialty);
    setViewType("one");
    setCurrentType("view");
  };

  // voltar para a lista
  const handleBackClick = () => {
    setViewType("many");
    setSelectedSpecialty(null);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div
          className={`relative flex items-center h-12 transition-all duration-300 ease-in-out mt-2 mb-2 shadow-lg bg-dark-300 text-blue-500 hover:bg-blue-500 hover:text-dark-200 rounded-3xl hover:rounded-xl cursor-pointer group mx-auto
          ${isExpanded ? "w-full md:w-64 justify-between" : "w-16 justify-center"}
        `}
        >
          <button>
            <div
              className={`flex items-center justify-center h-full ${
                isExpanded ? "pl-5" : "mx-auto"
              }`}
            >
              <ClipboardPlus />
            </div>

            <span
              className={`absolute left-14 p-2 px-4 rounded-xl text-white text-lg font-bold transition-transform duration-300 transform origin-left bottom-1 text-nowrap
              ${
                isExpanded
                  ? "scale-100"
                  : "scale-0 group-hover:scale-100 group-hover:bg-dark-500 group-hover:ml-4"
              }`}
            >
              Criar Especialidade
            </span>
          </button>
        </div>
      </DialogTrigger>

      <DialogContent className="shad-dialog sm:max-w-md">
        <DialogHeader className="mb-4 space-y-3">
          <DialogTitle>{label}</DialogTitle>
          <DialogDescription>Gerencie as especialidades</DialogDescription>
        </DialogHeader>

        {/* MODO CRIAR / EDITAR */}
        {currentType === "edit" ? (
          <SpecialtyForm
            specialtyId={selectedSpecialty?.id || ""}
            specialty={selectedSpecialty || undefined}
            setOpen={setOpen}
            name={selectedSpecialty?.name || ""}
            description={selectedSpecialty?.description || ""}
            price={selectedSpecialty?.price || ""}
            cost={selectedSpecialty?.cost || ""}
            onEditClick={() => setCurrentType("view")}
          />
        ) : (
          <>
            {/* LISTA */}
            {viewType === "many" ? (
              <SpecialtyPage
                specialties={specialtiesList}
                onClick={handleSelectSpecialty}
              />
            ) : (
              /* DETALHES */
              <SpecialtyDetails
                specialty={selectedSpecialty!}
                onEditClick={() => setCurrentType("edit")}
                onBackClick={handleBackClick}
              />
            )}
          </>
        )}

        {/* BOTÃO INFERIOR */}
        <button
          className="border border-neutral-500 rounded-lg p-1 mt-4 w-full"
          onClick={() => {
            if (currentType === "edit") {
              // se está editando, voltar
              setCurrentType("view");
              if (selectedSpecialty) setViewType("one");
              else setViewType("many");
              return;
            }

            if (viewType === "one") {
              // se está em detalhes, voltar para lista
              handleBackClick();
              return;
            }

            // Criar novo — limpando tudo
            setSelectedSpecialty(null);
            setCurrentType("edit");
            setViewType("one");
          }}
        >
          {currentType === "edit"
            ? "Voltar"
            : viewType === "one"
            ? "Voltar"
            : "Criar Novo"}
        </button>
      </DialogContent>
    </Dialog>
  );
};
