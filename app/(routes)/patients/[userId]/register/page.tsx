import Image from "next/image";
import RegisterForm from "@/components/forms/RegisterForm";
import { SearchParamProps } from "@/types";
import Link from "next/link";
import { getUserById } from "@/app/actions/getUsersById";
import { getPatientByUserId } from "@/app/actions/getPatientbyUserId";
import ErrorPage from "@/components/ErrorPage";

const Register = async ({ params: { userId } }: SearchParamProps) => {
  const currentUser = await getUserById(userId)
  const currentPatient = await getPatientByUserId(userId)

  if(!currentUser || !currentPatient) {
    return <ErrorPage/>
  }

  return (
    <div className="flex h-screen max-h-screen max-w-screen">
      <section className="remove-scrollbar container">
        <div className="sub-container max-w-[860px] flex-1 flex-col py-10">
          <Link href="/">
          <Image
            src="/assets/icons/logo-full.png"
            height={1000}
            width={1000}
            alt="patient"
            className="mb-12 h-10 w-fit"
          />
          </Link>
          <RegisterForm 
          currentUser={currentUser} 
          currentPatient={currentPatient}
          />
        </div>
      </section>

      <Image
        src="/assets/images/register-img.png"
        height={1000}
        width={1000}
        alt="patient"
        className="side-img max-w-[390px]"
      />
    </div>
  );
};

export default Register;
