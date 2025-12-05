import React from 'react';
import { SafePatient } from '@/types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { File, FileDown } from 'lucide-react';

interface PatientDetailsProps {
  patient: SafePatient;
}

const formatDate = (date: string | Date | null) => {
  if (!date) return 'N/A';
  const d = new Date(date);
  return d.toLocaleDateString('pt-BR');
};

// Define an array of objects representing the details to display
const patientDetailsList = [
  { label: 'Nome', key: 'name' },
  { label: 'Endereço', key: 'address' },
  { label: 'CPF', key: 'cpf' },
  { label: 'RG', key: 'rg' },
  { label: 'Email', key: 'email' },
  { label: 'Telefone', key: 'phone' },
  { label: 'Gênero', key: 'gender' },
  { label: 'Data de Nascimento', key: 'birthDate', format: (date: string | null) => date ? new Date(date).toLocaleDateString('pt-BR') : 'N/A' },
  { label: 'Ocupação', key: 'occupation' },
  { label: 'Nome do Contato de Emergência', key: 'emergencyContactName' },
  { label: 'Número do Contato de Emergência', key: 'emergencyContactNumber' },
  { label: 'Fornecedor de Seguro', key: 'insuranceProvider' },
  { label: 'Número da Apólice de Seguro', key: 'insurancePolicyNumber' },
];

const PatientDetails: React.FC<PatientDetailsProps> = ({ patient }) => {
  const generatePDF = async () => {
    // Capture the component as a canvas
    const element = document.getElementById('patient-details');
    if (!element) return;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');

    // Create a PDF document
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 295; // A4 height in mm
    const imgHeight = canvas.height * imgWidth / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save('patient-details.pdf');
  };

  return (
    <>
      <div id="patient-details" className="bg-dark-400 p-4 rounded-lg shadow-lg border border-neutral-700 text-white">
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {patientDetailsList.map(({ label, key, format }) => {
            const value = patient[key as keyof SafePatient];
            
            const displayValue = format 
              ? format(value as string | null) 
              : typeof value === 'object' && value instanceof Date 
                ? value.toLocaleDateString() 
                : value ?? 'N/A';
            
            return (
              <div key={key} className={`bg-dark-300 p-2 rounded-lg shadow-sm border border-dark-300 hover:bg-dark-300/50`}>
                <span className="font-light text-neutral-500 text-sm">{label}:</span><br/>
                <span className="ml-2 font-semibold">{displayValue || "N/A"}</span>
              </div>
            );
          })}
        </div>
        <div className='mt-8 p-2'>
          Informações Médicas Pessoais:
        </div>
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4 h-80 lg:h-60">
          <div className="bg-dark-300 p-2 rounded-lg shadow-sm border border-dark-300 hover:bg-dark-300/50">
            <span className="font-light text-neutral-500 text-sm">Alergias:</span><br/>
            <span className="ml-2 font-semibold">{patient.allergies}</span>
          </div>
          <div className="bg-dark-300 p-2 rounded-lg shadow-sm border border-dark-300 hover:bg-dark-300/50">
            <span className="font-light text-neutral-500 text-sm">Medicação Atual:</span><br/>
            <span className="ml-2 font-semibold">{patient.currentMedication}</span>
          </div>
          <div className="bg-dark-300 p-2 rounded-lg shadow-sm border border-dark-300 hover:bg-dark-300/50">
            <span className="font-light text-neutral-500 text-sm">Histórico Médico Familiar:</span><br/>
            <span className="ml-2 font-semibold">{patient.familyMedicalHistory}</span>
          </div>
          <div className="bg-dark-300 p-2 rounded-lg shadow-sm border border-dark-300 hover:bg-dark-300/50">
            <span className="font-light text-neutral-500 text-sm">Histórico Médico:</span><br/>
            <span className="ml-2 font-semibold">{patient.pastMedicalHistory}</span>
          </div>
        </div>
        <div className="p-2 mt-4">
          <div className='flex justify-between'>
            <span className="font-light text-neutral-500 text-sm">Criado Em:</span>
            <span>{formatDate(patient.createdAt)}</span>
          </div>
          <div className='flex justify-between'>
            <span className="font-light text-neutral-500 text-sm">Atualizado Em:</span>
            <span>{formatDate(patient.updatedAt)}</span>
          </div>
        </div>
        <div className='justify-between flex pt-2 px-5'>
          <p className="text-neutral-500 font-light text-xs">Id do Usuario: {patient.userId}</p>
          <p className="text-neutral-500 font-light text-xs">Id do Paciente: {patient.id}</p>
        </div>
      </div>
      <button
          onClick={generatePDF}
          className="mt-4 bg-blue-950 text-white py-2 px-3 rounded-lg hover:bg-blue-700 flex"
        >
          <FileDown className='mr-1' />Downlaod
        </button>
    </>
  );
};

export default PatientDetails;
