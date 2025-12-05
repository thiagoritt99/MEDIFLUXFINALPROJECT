import { getAllDoctors } from "@/app/actions/getAllDoctors";
import AllDoctor from "./AllDoctors";
import { doctorColumns } from "@/components/table/doctorColumns";
import PageContainer from "@/components/Elements/PageContainer";

export const dynamic = "force-dynamic";

const AllDoctorsPage = async () => {
  const doctors = await getAllDoctors()

  return (
    <PageContainer> 
      <AllDoctor
        columns={doctorColumns}
        doctors={doctors}
        doctorCount={doctors.length}
      />
    </PageContainer>
  );
};

export default AllDoctorsPage;
