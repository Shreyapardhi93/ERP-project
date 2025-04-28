import React from "react";
import { Card, CardContent } from "@/common/components/ui/card";
import { Avatar } from "@/common/components/ui/avatar";
import { Label } from "@/common/components/ui/label";
import { useGetuserByIdQuery } from "../../features/auth/api/userApi";
import { useParams } from "react-router-dom";

const UserProfile = () => {
  const { id } = useParams();
  const { data } = useGetuserByIdQuery(id);
  const user = data?.data;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        User Profile
      </h2>

      <Card className="shadow-lg rounded-xl overflow-hidden">
        <CardContent className="p-8 space-y-8">
          {/* Profile Header */}
          <div className="flex items-center gap-6">
            <img
              className="w-24 h-24 rounded-full shadow-md border"
              src={user?.profilePicture}
            />
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">
                {user?.name}
              </h3>
              <p className="text-gray-600">{user?.email}</p>
              <p className="text-gray-700 font-medium">Role: {user?.role}</p>
            </div>
          </div>

          {/* User Details */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Phone", value: user?.phone },
              { label: "Address", value: user?.address },
              { label: "Adhaar Number", value: user?.adhaarNumber },
            ].map((item, index) => (
              <div key={index}>
                <Label className="font-semibold text-gray-800">
                  {item.label}:
                </Label>
                <p className="text-gray-700">{item.value || "N/A"}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfile;





































