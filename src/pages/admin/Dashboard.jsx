import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/common/components/ui/card";
import useApi from "../../common/hooks/useApi";
import Loading from "../../common/components/Loading";
import { Staff } from "../../features/dashboard/components/Staff";
import { VehicleCategory } from "../../features/dashboard/components/VehicleCategory";
import { Loan } from "../../features/dashboard/components/Loan";
import { TeleCall } from "../../features/dashboard/components/Telecall";

function Dashboard() {
  const [data, setData] = useState([]);
  const { getApi } = useApi();
  const [loading, setloading] = useState(false);

  const getDashboardData = async () => {
    setloading(true);
    const response = await getApi("dashboard/admin");
    setData(response);
    setloading(false);
  };

  useEffect(() => {
    getDashboardData(); // Call API to get course data
  }, []);

  return (
    <div className="flex space-y-8 flex-col ">
      <Loading isLoading={loading} />
      <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Object.entries(data).map(([key, value]) => (
          <div key={key} className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <h2 className="text-lg font-semibold text-gray-700">{key}</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">{value}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default Dashboard;
