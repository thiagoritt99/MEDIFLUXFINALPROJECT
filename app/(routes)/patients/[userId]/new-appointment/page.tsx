import Image from "next/image";

import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { SearchParamProps } from "@/types";
import { getPatientById } from "@/app/actions/getPatientById";
import Link from "next/link";
import { getAllDoctors } from "@/app/actions/getAllDoctors";
import { getAllSpecialties } from "@/app/actions/getAllSpecialties";

const Appointment = async ({ params: { userId } }: SearchParamProps) => {
  const patient = await getPatientById(userId);
  const doctor = await getAllDoctors();
  const specialty = await getAllSpecialties();

  if (!patient || !doctor) {
    return <p>Patient or Doctor not found.</p>;
  }

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-[860px] flex-1 justify-between">
          <Link href={'/'}>
            <Image
              src="/assets/icons/logo-full.png"
              height={1000}
              width={1000}
              alt="logo"
              className="mb-12 h-10 w-fit"
            />
          </Link>
          <AppointmentForm
            specialty={specialty}
            doctor={doctor}
            patientId={patient.id}
            userId={patient.userId}
            patientName={patient.name}
            type="create"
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