import Image from "next/image";

import { SearchParamProps } from "@/types";
import { getPatientById } from "@/app/actions/getPatientById";
import Loading from "@/app/loading";
import { getAppointmentById } from "@/app/actions/getAppointmentById";
import Link from "next/link";
import { AppointmentUpdateForm } from "@/components/forms/AppointmentUpdateForm";
import { getAllSpecialties } from "@/app/actions/getAllSpecialties";
import { getAllDoctors } from "@/app/actions/getAllDoctors";
import Footer from "@/components/Footer";
import ErrorPage from "@/components/ErrorPage";

const Appointment = async ({ params: { userId, appointmentId } }: SearchParamProps) => {
  const patient = await getPatientById(userId);
  const appointment = await getAppointmentById(appointmentId)
  const specialty = await getAllSpecialties();
  const doctor = await getAllDoctors();

  if(!appointment) {
    return <ErrorPage/>
  }

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-[860px] flex-1 justify-between">
        <Link href="/">
          <Image
            src="/assets/icons/logo-full.png"
            height={1000}
            width={1000}
            alt="logo"
            className="mb-12 h-10 w-fit"
          />
          </Link>
          <AppointmentUpdateForm
            doctor={doctor}
            specialty={specialty}
            patientName={patient?.name || ''}
            appointment={appointment}
          />
        </div>
      </section>

      <Image
        src="/assets/images/appointment-img.png"
        height={1500}
        width={1500}
        alt="appointment"
        className="side-img max-w-[390px] bg-bottom"
      />
    </div>
  );
};

export default Appointment;
