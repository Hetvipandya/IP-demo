import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Mail,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
  Eye,
} from "lucide-react";

const DealerManagement = () => {
  const [dealers, setDealers] = useState([]);
  const [selectedDealer, setSelectedDealer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDealers();
  }, []);

  const fetchDealers = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "https://insurance-backend-eufn.onrender.com/api/user/dealers"
      );

      const data = await res.json();
      const allUsers = Array.isArray(data) ? data : data.users || [];

      const filtered = allUsers
        .filter((u) => u.role === "dealer")
        .sort((a, b) =>
          a.isApproved !== b.isApproved
            ? b.isApproved - a.isApproved
            : new Date(b.createdAt) - new Date(a.createdAt)
        );

      setDealers(filtered);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (id) => {
    await fetch(
      `https://insurance-backend-eufn.onrender.com/api/user/approve/${id}`,
      { method: "PUT" }
    );
    fetchDealers();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    await fetch(
      `https://insurance-backend-eufn.onrender.com/api/user/delete/${id}`,
      { method: "DELETE" }
    );

    setDealers((prev) => prev.filter((d) => d._id !== id));
  };

  const filteredDealers = dealers.filter((d) => {
    const q = search.toLowerCase();
    return (
      d.fullName?.toLowerCase().includes(q) ||
      d.emailId?.toLowerCase().includes(q)
    );
  });

  const approvedCount = dealers.filter((d) => d.isApproved).length;

  return (
    <div className="min-h-screen bg-[#f7f8fc] p-6">

      {/* HEADER */}
      <div className="sticky top-20 z-20 -mx-1 mb-5 bg-[#f7f8fc]/90 pb-3 backdrop-blur-sm">
        <div className="flex justify-between items-center rounded-xl border border-slate-200 bg-white/80 px-4 py-3 shadow-sm">

          <div className="flex items-center gap-2 border rounded-lg px-3 py-2 bg-white">
            <Search size={16} />
            <input
              className="outline-none"
              placeholder="Search dealers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded-xl overflow-hidden">
        <table className="w-full border-collapse">

          {/* HEAD */}
          <thead className="bg-[#1f2f86] text-white">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center p-6">
                  Loading...
                </td>
              </tr>
            ) : (
              filteredDealers.map((d) => (
                <tr key={d._id} className="border-b hover:bg-gray-50">

                  {/* NAME */}
                  <td className="p-3 font-medium">{d.fullName}</td>

                  {/* EMAIL */}
                  <td className="p-3 flex items-center gap-2 text-gray-600">
                    <Mail size={14} />
                    {d.emailId}
                  </td>

                  {/* STATUS */}
                  <td className="p-3 text-center">
                    {d.isApproved ? (
                      <span className="px-3 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                        Approved
                      </span>
                    ) : (
                      <span className="px-3 py-1 text-xs bg-yellow-100 text-yellow-600 rounded-full">
                        Pending
                      </span>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="p-3">
                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => setSelectedDealer(d)}
                        className="p-2 bg-gray-100 rounded hover:bg-gray-200"
                      >
                        <Eye size={14} />
                      </button>

                      {!d.isApproved && (
                        <button
                          onClick={() => handleApproval(d._id)}
                          className="px-3 py-1 text-xs bg-[#1f2f86] text-white rounded"
                        >
                          Approve
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(d._id)}
                        className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"
                      >
                        <Trash2 size={14} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL (OUTSIDE TABLE - FIXED) */}
      {selectedDealer && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">

          <div className="bg-white w-[90%] max-w-md rounded-xl p-6 shadow-xl">

            <h2 className="text-xl font-bold mb-4 text-center">
              Dealer Details
            </h2>

            <table className="w-full text-sm border">
              <tbody>
                <tr><td className="p-2 font-semibold">Name</td><td>{selectedDealer.fullName}</td></tr>
                <tr><td className="p-2 font-semibold">Email</td><td>{selectedDealer.emailId}</td></tr>
                <tr><td className="p-2 font-semibold">Mobile</td><td>{selectedDealer.mobileNumber}</td></tr>
                <tr><td className="p-2 font-semibold">Role</td><td>{selectedDealer.role}</td></tr>
                <tr><td className="p-2 font-semibold">Address</td><td>{selectedDealer.address || "-"}</td></tr>
                <tr><td className="p-2 font-semibold">Status</td><td>{selectedDealer.isApproved ? "Approved" : "Pending"}</td></tr>
              </tbody>
            </table>

            <button
              onClick={() => setSelectedDealer(null)}
              className="mt-4 w-full bg-[#1f2f86] text-white py-2 rounded-lg"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default DealerManagement;