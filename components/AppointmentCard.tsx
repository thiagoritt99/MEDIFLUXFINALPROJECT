import React from 'react';
import { SafeAppointment } from '@/types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { FileDown } from 'lucide-react';

interface AppointmentCardProps {
  appointment: SafeAppointment;
}

const getStatusEmoji = (status: string | null): string => {
  switch (status) {
    case 'cancelled':
      return '❌';
    case 'scheduled':
      return '📅';
    case 'pending':
      return '⏳';
    case 'completed':
      return '✅';
    default:
      return '⚪';
  }
};

const getStatusClass = (status: string | null): string => {
  switch (status) {
    case 'cancelled':
      return 'text-red-500';
    case 'completed':
      return 'text-green-500';
    case 'scheduled':
      return 'text-yellow-500';
    case 'pending':
      return 'text-blue-500';
    default:
      return 'text-gray-500';
  }
};

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment }) => {
  const generatePDF = async () => {
    // Create a new div for PDF content
    const pdfContent = document.createElement('div');
    pdfContent.style.position = 'absolute';
    pdfContent.style.left = '0';
    pdfContent.style.top = '0';
    pdfContent.style.width = '210mm'; // A4 width in mm
    pdfContent.style.height = '297mm'; // A4 height in mm
    pdfContent.style.backgroundColor = 'white';
    pdfContent.style.color = 'black';
    pdfContent.style.fontFamily = 'Arial, sans-serif';
    pdfContent.style.padding = '20mm'; // Use mm for consistent sizing
    pdfContent.style.boxSizing = 'border-box';

    // Fill the PDF content div with data
    const contentHtml = `
      <div style="font-size: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="font-size: 20px; font-weight: bold;">Detalhes da Consulta</div>
          <div style="font-size: 14px; color: gray;">✏️</div>
        </div>
        <hr/>
        <div style="margin-top: 10mm;">
          <div style="margin-bottom: 5mm;">
            <strong>Data da Consulta:</strong> ${new Date(appointment.schedule).toLocaleDateString()}
          </div>
          <div style="margin-bottom: 5mm;">
            <strong>Data Agendado:</strong> ${new Date(appointment.schedule).toLocaleDateString()}
          </div>
          <hr/>
          <div style="margin-bottom: 5mm;">
            <strong>Status:</strong> 
            <span style="color: ${getStatusClass(appointment.status)}">
              ${getStatusEmoji(appointment.status)} 
              ${appointment.status === 'pending' && 'Pendente'}
              ${appointment.status === 'cancelled' && 'Cancelado'}
              ${appointment.status === 'completed' && 'Completo'}
              ${appointment.status === 'scheduled' && 'Marcado'}
            </span>
          </div>
          <hr/>
          <div style="margin-bottom: 5mm;">
            <strong>Motivo da Consulta:</strong> ${appointment.reason}
          </div>
          ${appointment.cancellationReason ? `
            <div style="margin-bottom: 5mm;">
              <strong>Motivo do Cancelamento:</strong> ${appointment.cancellationReason}
            </div>
            <hr/>
          ` : ''}
          <div style="margin-bottom: 5mm;">
            <strong>ID da Consulta:</strong> ${appointment.id}
          </div>
          <hr/>
          <div>
            <strong>ID do Usuario:</strong> ${appointment.userId}
          </div>
        </div>
      </div>
    `;
    
    pdfContent.innerHTML = contentHtml;
    document.body.appendChild(pdfContent);
    
    // Capture the PDF content as a canvas
    const canvas = await html2canvas(pdfContent, { 
      backgroundColor: 'white',
      scale: 2 // Increase scale for better quality
    });
    const imgData = canvas.toDataURL('image/png');
    
    // Clean up
    document.body.removeChild(pdfContent);

    // Create and save the PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = canvas.height * imgWidth / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    // Add the image to the first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add additional pages if needed
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save('appointment-details.pdf');
  };

  return (
    <div className="relative p-4 rounded-lg shadow-lg border border-gray-300 transition-transform transform hover:scale-105 hover:shadow-xl duration-300">
      <div className="absolute top-2 right-2 text-sm text-gray-500 hover:text-gray-700 cursor-pointer transition-colors -m-1">
        ✏️
      </div>
      
      <div className="flex flex-col gap-2 min-h-60 max-h-60">
        <div className="flex justify-between text-md">
          <span className="font-light text-sm">Data da Consulta:</span>
          <span>{new Date(appointment.schedule).toLocaleDateString()}</span>
        </div>
        <div className="flex justify-between font-light text-xs text-neutral-500 -mt-2">
          <span>Data Agendado:</span>
          <span>{new Date(appointment.schedule).toLocaleDateString()}</span>
        </div>
        <hr/>
        <div className="flex justify-between text-md mb-2">
          <span className="font-light text-sm">Status:</span>
          <span className={`flex items-center ${getStatusClass(appointment.status)}`}>
            <span className="mr-2">{getStatusEmoji(appointment.status)}</span>
            <span>{appointment.status === "pending" && "Pendente"}</span>
            <span>{appointment.status === "cancelled" && "Cancelado"}</span>
            <span>{appointment.status === "completed" && "Completo"}</span>
            <span>{appointment.status === "scheduled" && "Marcado"}</span>
          </span>
        </div>
        <hr/>
        <div className="flex justify-between text-sm max-h-10 overflow-y-clip hover:overflow-visible hover:h-full bg-dark-300 z-10">
          <span className="max-w-1/6 font-light text-sm">
            Motivo da Consulta:
          </span>
          <span className='text-end max-w-4/6'>
            {appointment.reason}
          </span>
        </div>
        <hr/>
        {appointment.cancellationReason &&
        <>
        <div className="flex justify-between text-md overflow-clip">
          <span className="max-w-1/6 font-light text-sm">
            Motivo do Cancelamento:
          </span>
          <span>{appointment.cancellationReason}</span>
        </div>
        <hr/>
        </>
        }
      </div>
      <div className="flex font-light justify-between text-xs text-neutral-500">
        <span>ID da Consulta:</span>
        <span>{appointment.id}</span>
      </div>
      <hr className='border-neutral-500'/>
      <div className="flex font-light justify-between text-xs text-neutral-500 overflow-hidden hover:overflow-auto transition">
        <span>ID do Usuario:</span>
        <span>{appointment.userId}</span>
      </div>
      <button
        onClick={generatePDF}
        className="mt-4 bg-blue-950 text-white font-medium text-sm py-1 px-1 rounded-lg hover:bg-blue-700 flex"
      >
        <FileDown className='mr-1' /> Download
      </button>
    </div>
  );
};

export default AppointmentCard;
