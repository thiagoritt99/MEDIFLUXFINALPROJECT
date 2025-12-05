import AllPatients from "./AllPatients";
import { getAllPatients } from "@/app/actions/getAllPatients";
import PageContainer from "@/components/Elements/PageContainer";
import { patientColumns } from "@/components/table/patientColumns";

export const dynamic = "force-dynamic";

const AllPatientsPage = async () => {
  const patients = await getAllPatients()

  return (
      <PageContainer>      
        <AllPatients 
          columns={patientColumns}
          patients={patients}
          patientCount={patients.length}
        />
      </PageContainer>
  );
};

export default AllPatientsPage;
