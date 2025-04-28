import React, { useState } from 'react';
import { Button } from '@/common/components/ui/button';
import { PencilIcon } from "lucide-react"; 
import { useGetUsersQuery } from "../../features/auth/api/userApi";
import { useUserParams } from "../../features/auth/hooks/useUserParams";

const AddTimeTable = () => {
  const { search, filter, sort, page } = useUserParams();
  const [selectedFaculty, setSelectedFaculty] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [currentCell, setCurrentCell] = useState(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const lectures = [1, 2, 3, 4, 5, 6];

  const { data: userData, isLoading } = useGetUsersQuery({
    search,
    filter: { ...filter, role: "faculty" },
    sort,
    page,
  });

  const facultyList = userData?.data?.records || [];

  const openFacultyModal = (day, lecture) => {
    setCurrentCell({ day, lecture });
    setShowModal(true);
  };

  const handleFacultySelect = (faculty) => {
    if (currentCell) {
      setSelectedFaculty((prev) => ({
        ...prev,
        [`${currentCell.day}-${currentCell.lecture}`]: faculty,
      }));
      setShowModal(false);
    }
  };

  const renderCell = (day, lecture) => {
    const faculty = selectedFaculty[`${day}-${lecture}`];
    return (
      <div className="flex justify-between items-center p-1">
        <span className=" w-32 text-sm">{faculty ? faculty.name : "No Faculty"}</span>
        <button
          onClick={() => openFacultyModal(day, lecture)}
          className="bg-blue-500 text-white p-1 rounded-md flex items-center"
        >
          <PencilIcon size={16} />
        </button>
      </div>
    );
  };

  return (
    <div className="container mx-auto p-5 w-full border-2 border-slate-950">
      <h2 className="text-xl text-center font-semibold ">NIRT Faculty Timetable</h2>
      <h2 className="text-xl text-center font-semibold mb-6">Year 2025-26</h2>

      {/* Timetable Grid */}
      <div className="grid grid-cols-7 gap-0">
        <div className="font-semibold border-2 border-slate-950 text-center text-sm p-2">Week</div>
        {lectures.map((lecture) => (
          <div key={lecture} className="font-semibold border-2 border-slate-950 text-center text-sm p-2">
            Lecture {lecture}
          </div>
        ))}

        {daysOfWeek.map((day) => (
          <React.Fragment key={day}>
            <div className="font-semibold border-2 border-slate-950 flex items-center justify-center text-center text-sm p-2">
              {day}
            </div>
            {lectures.map((lecture) => (
              <div key={`${day}-${lecture}`} className="border-2 border-slate-950 p-2">
                {renderCell(day, lecture)}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>

      {/* Faculty Selection Modal */}
      {showModal && currentCell && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80">
            <h3 className="text-lg font-semibold mb-4">
              Select Faculty for {currentCell.day} - Lecture {currentCell.lecture}
            </h3>
            <div className="max-h-60 overflow-y-auto space-y-2">
              {facultyList.length > 0 ? (
                facultyList.map((faculty) => (
                  <div
                    key={faculty.id}
                    onClick={() => handleFacultySelect(faculty)}
                    className="p-2 border rounded hover:bg-gray-100 cursor-pointer text-sm"
                  >
                    {faculty.name}
                  </div>
                ))
              ) : (
                <div className="text-gray-500 text-sm">No Faculty Found</div>
              )}
            </div>
            <Button onClick={() => setShowModal(false)} className="mt-4 w-full">
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddTimeTable;
