import RepairReportForm from "../../components/RepairReportForm";
import RepairHeatMap from "../../components/RepairHeatMap";
import RepairReportsList from "../../components/RepairReportsList";

export default function RepairDashboard() {
  return (
    <div className="container mx-auto p-4">
      
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Neighborhood Repair AI
        </h1>
        <p className="text-gray-600">
          Report issues and track repairs in your community
        </p>
      </div>

      <div className="max-w-4xl mb-8">
        <RepairReportForm />
      </div>

      <div className="max-w-4xl grid lg:grid-cols-2 gap-8 mb-12">
        <div>
          <RepairHeatMap />
        </div>
        <div>
          <RepairReportsList />
        </div>
      </div>
    </div>
  );
}
