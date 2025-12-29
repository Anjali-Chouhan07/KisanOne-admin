import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Request() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([
    { id: 1, company: "AgriGrow Pvt Ltd", gstNo: "09ABC1234Z7" },
    { id: 2, company: "Kisan Equipments Co.", gstNo: "23XYZ5678L3" },
    { id: 3, company: "Organic Roots Traders", gstNo: "27LMN9101P5" },
  ]);

  

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-6">
      <h1 className="text-3xl font-bold text-green-700 mb-8 text-center">
        Pending Requests
      </h1>

      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-6">
        <div className="space-y-6">
          {requests.map((req) => (
            <div
              key={req.id}
              className="border border-blue-100 rounded-xl p-5 flex justify-between items-center hover:shadow-sm transition"
            >
              <div>
                <p className="text-gray-700 font-medium">
                  <span className="text-blue-700 font-semibold">Company:</span>{" "}
                  {req.company}
                </p>
                <p className="text-gray-700 font-medium">
                  <span className="text-blue-700 font-semibold">GST No:</span>{" "}
                  {req.gstNo}
                </p>
              </div>

              <button onClick={() => navigate(`/view/${req.id}`)} className="bg-green-600 text-white py-2 px-4 rounded-xl hover:bg-blue-700 transition">View</button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
