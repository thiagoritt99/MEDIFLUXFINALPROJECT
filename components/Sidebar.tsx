'use client'

import { Specialty } from '@prisma/client';
import {
  DoorOpenIcon,
  Home,
  ArrowLeft,
  BookUser,
  ClipboardList,
  ArrowRight,
  BriefcaseMedical,
  ChartColumn,
  UserRound,
  Stethoscope
} from 'lucide-react';

import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { SpecialtyModal } from './models/SpecialtyModal';
import Link from 'next/link';

import { TriggerModal as DoctorTriggerModal } from './models/TriggerModel';
import { PatientForm } from './forms/PatientForm';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';


interface SideBarProps {
  specialties: Specialty[];
}

const Sidebar: React.FC<SideBarProps> = ({ specialties }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  if (!pathname?.startsWith('/admin')) return null;

  const toggleSidebar = () => setIsExpanded((prev) => !prev);
  const closeSidebar = () => setIsExpanded(false);

  const imageSrc = `/assets/icons/logo-${isExpanded ? 'full' : 'icon'}.png`;

  return (
    <>
      {isExpanded && <div className="fixed md:inset-0 md:bg-black md:bg-opacity-70 z-40" />}

      <div
        className={`fixed top-0 left-0 flex flex-col bg-dark-400 text-white shadow-lg z-50 
          transition-all duration-300 ease-in-out w-full mr-5 md:h-screen
        ${isExpanded ? 'w-full md:w-72 h-screen' : 'md:w-20 h-32'}`}
      >

        {/* LOGO */}
        <Link href="/admin">
          <Image
            alt="Client Logo"
            src={imageSrc}
            height={isExpanded ? 290 : 70}
            width={isExpanded ? 290 : 70}
            className={`p-2 mx-auto ${isExpanded ? 'max-w-[290px]' : 'max-w-[70px]'}`}
          />
        </Link>

        {/* ABRIR / FECHAR */}
        <div
          className="flex items-center justify-center h-12 mt-2 mb-2 mx-auto cursor-pointer hover:bg-dark-200 rounded-2xl p-2"
          onClick={toggleSidebar}
        >
          {isExpanded ? <ArrowLeft size={24} /> : <ArrowRight size={24} />}
        </div>

        <hr className="mx-4" />

        {/* LINKS */}
        <div className="mt-1">

          <SideBarIcon icon={<Home />} text="Dashboard" isExpanded={isExpanded} href="/admin" closeSidebar={closeSidebar} />

          <SideBarIcon icon={<ClipboardList />} text="Todas Consultas" isExpanded={isExpanded} href="/admin/appointments" closeSidebar={closeSidebar} />

          <SideBarIcon icon={<BookUser />} text="Todos Pacientes" isExpanded={isExpanded} href="/admin/patients" closeSidebar={closeSidebar} />

          <SideBarIcon icon={<BriefcaseMedical />} text="Todos Médicos" isExpanded={isExpanded} href="/admin/doctor" closeSidebar={closeSidebar} />

          <hr className="m-4" />


          {/* ================================
              CRIAR MÉDICO (TriggerModel)
          ================================= */}
          <DoctorTriggerModal
            className={`relative flex items-center h-12 my-2 shadow-lg bg-dark-300 
            text-blue-500 hover:bg-blue-500 hover:text-dark-200 rounded-3xl 
            hover:rounded-xl cursor-pointer group mx-auto transition-all duration-300 
            ${isExpanded ? 'w-full md:w-64 justify-between' : 'w-16 justify-center'}`}
            label="Criar Médico"
            doctorType="edit"
            doctorId=""
            name=""
            email=""
            phone=""
          />


          {/* ================================
              BUSCAR / CRIAR PACIENTE
          ================================= */}
          <PatientModalButton isExpanded={isExpanded} />


          <SpecialtyModal label="Criar Especialidade" isExpanded={isExpanded} />

          <hr className="m-4" />

          <SideBarIcon icon={<ChartColumn />} text="Analíticos" isExpanded={isExpanded} href="/admin/reports" closeSidebar={closeSidebar} />

        </div>

        {/* SAIR */}
        <div className="mt-auto bottom-0 mb-2">
          <SideBarIcon icon={<DoorOpenIcon />} text="Sair" isExpanded={isExpanded} closeSidebar={closeSidebar} />
        </div>

      </div>
    </>
  );
};

export default Sidebar;





/* ===========================================================
   ÍCONE PADRÃO DE MENU
=========================================================== */

type sideBarIconProps = {
  icon: React.ReactNode;
  text: string;
  isExpanded: boolean;
  href?: string;
  closeSidebar: () => void;
};

const SideBarIcon: React.FC<sideBarIconProps> = ({ icon, text, isExpanded, href, closeSidebar }) => {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("accessKey");
    router.push("/");
  };

  return (
    <button
      onClick={() => {
        if (href) {
          router.push(href);
          closeSidebar();
        } else {
          handleLogout();
        }
      }}
      className={`relative flex items-center h-12 my-2 shadow-lg bg-dark-300 
        text-blue-500 hover:bg-blue-500 hover:text-dark-200 rounded-3xl 
        hover:rounded-xl cursor-pointer group mx-auto transition-all duration-300
        ${isExpanded ? 'w-full md:w-64 justify-between' : 'w-16 justify-center'}`}
    >
      <div className={`flex items-center justify-center h-full ${isExpanded ? 'pl-5' : 'mx-auto'}`}>
        {icon}
      </div>

      {/* TEXTO APARECE APENAS QUANDO EXPANDIDO */}
      <span
        className={`absolute left-14 p-2 px-4 rounded-xl text-white text-lg font-bold
        transition-transform duration-300 origin-left bottom-1 text-nowrap
        ${isExpanded ? 'scale-100' : 'scale-0 group-hover:scale-100 group-hover:bg-dark-500 group-hover:ml-4'}`}
      >
        {text}
      </span>
    </button>
  );
};





/* ===========================================================
    BOTÃO + MODAL DE PACIENTE (AGORA FECHA E REDIRECIONA)
=========================================================== */

const PatientModalButton: React.FC<{ isExpanded: boolean }> = ({ isExpanded }) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      
      <DialogTrigger asChild>
        <button
          className={`relative flex items-center h-12 shadow-lg bg-dark-300 text-blue-500 
            hover:bg-blue-500 hover:text-dark-200 rounded-3xl hover:rounded-xl cursor-pointer 
            group mx-auto my-2 transition-all duration-300
            ${isExpanded ? "w-full md:w-64 justify-between" : "w-16 justify-center"}`}
        >
          <div className={`flex items-center justify-center h-full ${isExpanded ? "pl-5" : "mx-auto"}`}>
            <UserRound />
          </div>

          <span
            className={`absolute left-14 p-2 px-4 rounded-xl text-white text-lg font-bold
              transition-transform duration-300 origin-left bottom-1 text-nowrap
              ${
                isExpanded
                  ? "scale-100"
                  : "scale-0 group-hover:scale-100 group-hover:bg-dark-500 group-hover:ml-4"
              }
            `}
          >
            Buscar ou Criar Paciente
          </span>
        </button>
      </DialogTrigger>


      <DialogContent className="shad-dialog sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Buscar ou Criar Paciente</DialogTitle>
          <DialogDescription>
            Informe o CPF ou CNPJ para iniciar uma busca ou cadastro.
          </DialogDescription>
        </DialogHeader>

        {/* AGORA O FORM FECHA O MODAL */}
        <PatientForm setOpen={setOpen} />
        
      </DialogContent>

    </Dialog>
  );
};
