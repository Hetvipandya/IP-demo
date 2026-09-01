// import { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   Activity,
//   ArrowUpRight,
//   Calendar,
//   CheckCircle2,
//   Clock,
//   Eye,
//   FileText,
//   Mail,
//   ShieldCheck,
//   Trash2,
//   UserCheck,
//   Users,
//   XCircle,
//   AlertCircle,
//   Building2,
//   Car,
//   LogOut,
// } from "lucide-react";

// const AdminHome = () => {
//   const navigate = useNavigate();

//   const [dealers, setDealers] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [loadingApplicationId, setLoadingApplicationId] = useState(null);

//   const handleLogout = () => {
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("executiveToken");
//     localStorage.removeItem("token");
//     localStorage.removeItem("executiveId");
//     navigate("/login");
//   };

//   useEffect(() => {
//     fetchApplications();
//     fetchDealers();
//   }, []);

//   const fetchApplications = async () => {
//     try {
//       const token =
//         localStorage.getItem("executiveToken") ||
//         localStorage.getItem("adminToken");

//       const executiveId = localStorage.getItem("executiveId");

//       if (!token || !executiveId) {
//         console.log("Missing token or executiveId");
//         setLoading(false);
//         return;
//       }

//       const res = await fetch(
//         `https://insurance-backend-eufn.onrender.com/api/application/executive/${executiveId}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const data = await res.json();

//       if (res.ok) {
//         setApplications(data || []);
//       } else {
//         console.log(data.message || "Failed to fetch applications");
//         setApplications([]);
//       }
//     } catch (error) {
//       console.log("Fetch error:", error);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchDealers = async () => {
//     try {
//       const res = await fetch(
//         "https://insurance-backend-eufn.onrender.com/api/user/dealers"
//       );

//       const responseData = await res.json();

//       const allUsers = Array.isArray(responseData)
//         ? responseData
//         : responseData.users || [];

//       setDealers(allUsers.filter((user) => user.role === "dealer"));
//     } catch (err) {
//       console.error("Failed to fetch dealers:", err);
//     }
//   };

//   const handleViewDetails = async (id) => {
//     const token =
//       localStorage.getItem("adminToken") ||
//       localStorage.getItem("token");

//     if (!token) {
//       console.warn("No admin token found in localStorage");
//       return;
//     }

//     try {
//       setLoadingApplicationId(id);

//       const res = await fetch(
//         `https://insurance-backend-eufn.onrender.com/api/application/${id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       const data = await res.json();

//       if (res.ok && data) {
//         navigate(`/executive/application-detail/${id}`, {
//           state: { application: data },
//         });
//       } else {
//         console.error("Failed to fetch application details:", data);
//       }
//     } catch (err) {
//       console.error("Error fetching application details:", err);
//     } finally {
//       setLoadingApplicationId(null);
//     }
//   };

//   const handleApproval = async (id) => {
//     try {
//       const res = await fetch(
//         `https://insurance-backend-eufn.onrender.com/api/user/approve/${id}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (res.ok) {
//         alert("Dealer Approved Successfully!");
//         fetchDealers();
//       }
//     } catch (err) {
//       console.error("Error approving dealer:", err);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this dealer?")) {
//       return;
//     }

//     try {
//       const res = await fetch(
//         `https://insurance-backend-eufn.onrender.com/api/user/delete/${id}`,
//         {
//           method: "DELETE",
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (res.ok) {
//         setDealers((prev) =>
//           prev.filter((dealer) => dealer._id !== id)
//         );

//         alert("Dealer deleted successfully!");
//       }
//     } catch (err) {
//       console.error("Error deleting dealer:", err);
//       alert("Failed to delete dealer");
//     }
//   };

//   const stats = useMemo(() => {
//     const pending = applications.filter(
//       (app) => (app.status || "pending") === "pending"
//     ).length;

//     const approved = applications.filter(
//       (app) => app.status === "approved"
//     ).length;

//     const rejected = applications.filter(
//       (app) => app.status === "rejected"
//     ).length;

//     const approvedDealers = dealers.filter(
//       (dealer) => dealer.isApproved
//     ).length;

//     return {
//       total: applications.length,
//       pending,
//       approved,
//       rejected,
//       approvedDealers,
//       pendingDealers: dealers.length - approvedDealers,
//     };
//   }, [applications, dealers]);

//   const pendingApplications = useMemo(
//     () =>
//       applications.filter(
//         (app) => (app.status || "pending") === "pending"
//       ),
//     [applications]
//   );

//   const latestPendingApplications = useMemo(
//     () =>
//       [...pendingApplications]
//         .sort(
//           (a, b) =>
//             new Date(b.createdAt || 0) -
//             new Date(a.createdAt || 0)
//         )
//         .slice(0, 6),
//     [pendingApplications]
//   );

//   const waitingDealers = dealers
//     .filter((dealer) => !dealer.isApproved)
//     .slice(0, 5);

//   const completedReviews = stats.approved + stats.rejected;

//   return (
//     <div className="min-h-screen bg-[#f8fafc]">
//       {/* =====================================================
//           FIXED / STICKY EXECUTIVE HEADER
//       ====================================================== */}
//       <header className="sticky top-0 z-[100] w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
//         <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="h-[68px] flex items-center justify-between">
//             {/* Left */}
//             <div className="flex items-center gap-3">
//               <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
//                 <ShieldCheck className="w-5 h-5 text-white" />
//               </div>

//               <div>
//                 <h1 className="text-lg font-semibold text-slate-900 leading-tight">
//                   Executive Dashboard
//                 </h1>

//                 <p className="text-xs text-slate-500 hidden sm:block">
//                   Policy & dealer management
//                 </p>
//               </div>
//             </div>

//             {/* Right */}
//             <button
//               onClick={handleLogout}
//               className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition"
//             >
//               <LogOut className="w-4 h-4" />
//               <span className="hidden sm:inline">Logout</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* =====================================================
//           MAIN CONTENT
//       ====================================================== */}
//       <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">

//         {/* ===================================================
//             STAT CARDS
//         ==================================================== */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//           <StatCard
//             label="Total Policies"
//             value={stats.total}
//             icon={<FileText className="w-5 h-5" />}
//             iconBg="bg-blue-50"
//             iconColor="text-blue-600"
//           />

//           <StatCard
//             label="Pending Review"
//             value={stats.pending}
//             icon={<Clock className="w-5 h-5" />}
//             iconBg="bg-amber-50"
//             iconColor="text-amber-600"
//           />

//           <StatCard
//             label="Approved"
//             value={stats.approved}
//             icon={<CheckCircle2 className="w-5 h-5" />}
//             iconBg="bg-emerald-50"
//             iconColor="text-emerald-600"
//           />

//           <StatCard
//             label="Declined"
//             value={stats.rejected}
//             icon={<XCircle className="w-5 h-5" />}
//             iconBg="bg-red-50"
//             iconColor="text-red-600"
//           />
//         </div>

//         {/* ===================================================
//             CONTENT
//         ==================================================== */}
//         <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
//           {/* =================================================
//               APPLICATIONS
//           ================================================== */}
//           <section className="xl:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden">
//             {/* Header */}
//             <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
//               <div className="flex items-center gap-3">
//                 <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
//                   <FileText className="w-5 h-5 text-blue-600" />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-semibold text-slate-900">
//                     Pending Policy Files
//                   </h3>

//                   <p className="text-xs text-slate-500 mt-0.5">
//                     Applications waiting for review
//                   </p>
//                 </div>
//               </div>

//               <Link
//                 to="/admin/pending-applications"
//                 className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-700"
//               >
//                 View All
//                 <ArrowUpRight className="w-4 h-4" />
//               </Link>
//             </div>

//             {/* Small Summary */}
//             <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50">
//               <SmallMetric
//                 label="Pending Files"
//                 value={pendingApplications.length}
//               />

//               <SmallMetric
//                 label="Need Review"
//                 value={stats.pending}
//                 valueClass="text-amber-600"
//               />

//               <SmallMetric
//                 label="Completed"
//                 value={completedReviews}
//                 valueClass="text-emerald-600"
//               />
//             </div>

//             {/* Application List */}
//             <div className="max-h-[560px] overflow-y-auto divide-y divide-slate-100">
//               {loading ? (
//                 <LoadingState />
//               ) : latestPendingApplications.length > 0 ? (
//                 latestPendingApplications.map((app) => (
//                   <ApplicationRow
//                     key={app._id}
//                     app={app}
//                     isLoading={loadingApplicationId === app._id}
//                     onViewDetails={handleViewDetails}
//                   />
//                 ))
//               ) : (
//                 <EmptyState
//                   title="No pending applications"
//                   subtitle="All policy files have been reviewed."
//                 />
//               )}
//             </div>
//           </section>

//           {/* =================================================
//               RIGHT SIDE
//           ================================================== */}
//           <div className="space-y-5">
//             {/* =================================================
//                 DEALER APPROVAL
//             ================================================== */}
//             <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
//               <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-3">
//                 <div className="w-9 h-9 rounded-lg bg-violet-50 flex items-center justify-center">
//                   <ShieldCheck className="w-5 h-5 text-violet-600" />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-semibold text-slate-900">
//                     Dealer Approvals
//                   </h3>

//                   <p className="text-xs text-slate-500 mt-0.5">
//                     Manage dealer accounts
//                   </p>
//                 </div>
//               </div>

//               {/* Dealer Counts */}
//               <div className="grid grid-cols-2 border-b border-slate-200">
//                 <div className="p-4 border-r border-slate-200">
//                   <p className="text-xs text-slate-500">
//                     Pending Dealers
//                   </p>

//                   <p className="text-2xl font-semibold text-amber-600 mt-1">
//                     {stats.pendingDealers}
//                   </p>
//                 </div>

//                 <div className="p-4">
//                   <p className="text-xs text-slate-500">
//                     Approved Dealers
//                   </p>

//                   <p className="text-2xl font-semibold text-emerald-600 mt-1">
//                     {stats.approvedDealers}
//                   </p>
//                 </div>
//               </div>

//               {/* Dealer List */}
//               <div className="max-h-[390px] overflow-y-auto divide-y divide-slate-100">
//                 {waitingDealers.length > 0 ? (
//                   waitingDealers.map((dealer) => (
//                     <DealerCard
//                       key={dealer._id}
//                       dealer={dealer}
//                       onApprove={handleApproval}
//                       onDelete={handleDelete}
//                     />
//                   ))
//                 ) : (
//                   <EmptyState
//                     title="All dealers approved"
//                     subtitle="No dealer account is waiting for approval."
//                     compact
//                   />
//                 )}
//               </div>

//               {/* Manage */}
//               <div className="p-4 border-t border-slate-200">
//                 <Link
//                   to="/admin/dealer-management"
//                   className="flex items-center justify-center gap-2 w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
//                 >
//                   Manage All Dealers
//                   <ArrowUpRight className="w-4 h-4" />
//                 </Link>
//               </div>
//             </section>

//             {/* =================================================
//                 WORK SUMMARY
//             ================================================== */}
//             <section className="bg-white border border-slate-200 rounded-xl p-5">
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
//                   <Activity className="w-5 h-5 text-slate-600" />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-semibold text-slate-900">
//                     Work Summary
//                   </h3>

//                   <p className="text-xs text-slate-500 mt-0.5">
//                     Current workload
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <PriorityItem
//                   label="Policy files waiting"
//                   value={stats.pending}
//                 />

//                 <PriorityItem
//                   label="Dealer approvals pending"
//                   value={stats.pendingDealers}
//                 />

//                 <PriorityItem
//                   label="Completed reviews"
//                   value={completedReviews}
//                 />
//               </div>
//             </section>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// /* ============================================================
//    STAT CARD
// ============================================================ */

// const StatCard = ({
//   label,
//   value,
//   icon,
//   iconBg,
//   iconColor,
// }) => {
//   return (
//     <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
//       <div className="flex items-center justify-between gap-3">
//         <div className="min-w-0">
//           <p className="text-xs sm:text-sm font-medium text-slate-500 truncate">
//             {label}
//           </p>

//           <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
//             {value}
//           </p>
//         </div>

//         <div
//           className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconBg} ${iconColor}`}
//         >
//           {icon}
//         </div>
//       </div>
//     </div>
//   );
// };

// /* ============================================================
//    SMALL METRIC
// ============================================================ */

// const SmallMetric = ({
//   label,
//   value,
//   valueClass = "text-slate-900",
// }) => {
//   return (
//     <div className="px-4 py-3 border-r last:border-r-0 border-slate-200">
//       <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
//         {label}
//       </p>

//       <p className={`text-lg sm:text-xl font-bold mt-1 ${valueClass}`}>
//         {value}
//       </p>
//     </div>
//   );
// };

// /* ============================================================
//    APPLICATION ROW
// ============================================================ */

// const ApplicationRow = ({
//   app,
//   isLoading,
//   onViewDetails,
// }) => {
//   const statusColors = {
//     pending: "bg-amber-50 text-amber-700 border-amber-100",
//     approved:
//       "bg-emerald-50 text-emerald-700 border-emerald-100",
//     rejected:
//       "bg-red-50 text-red-700 border-red-100",
//   };

//   const status = app.status || "pending";

//   return (
//     <div className="px-5 py-4 hover:bg-slate-50 transition">
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         {/* Details */}
//         <div className="min-w-0 flex-1">
//           <div className="flex items-center gap-2 flex-wrap mb-2">
//             <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
//               <Car className="w-4 h-4 text-slate-500" />
//             </div>

//             <h4 className="text-sm font-semibold text-slate-900">
//               {app.carNo || "Unknown Vehicle"}
//             </h4>

//             <span
//               className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold capitalize ${
//                 statusColors[status] || statusColors.pending
//               }`}
//             >
//               {status}
//             </span>
//           </div>

//           <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
//             <span className="flex items-center gap-1.5">
//               <Users className="w-3.5 h-3.5" />
//               {app.user?.fullName || "Dealer not available"}
//             </span>

//             <span className="flex items-center gap-1.5">
//               <Activity className="w-3.5 h-3.5" />
//               Type: {app.tp || "N/A"}
//             </span>

//             <span className="flex items-center gap-1.5">
//               <Calendar className="w-3.5 h-3.5" />

//               {app.createdAt
//                 ? new Date(app.createdAt).toLocaleDateString()
//                 : "N/A"}
//             </span>
//           </div>

//           {app.otherDetails && (
//             <p className="text-xs text-slate-400 mt-2 line-clamp-2">
//               {app.otherDetails}
//             </p>
//           )}
//         </div>

//         {/* Button */}
//         <button
//           onClick={() => onViewDetails(app._id)}
//           disabled={isLoading}
//           className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 text-white text-xs sm:text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
//         >
//           <Eye className="w-4 h-4" />

//           {isLoading ? "Loading..." : "View Details"}
//         </button>
//       </div>
//     </div>
//   );
// };

// /* ============================================================
//    DEALER CARD
// ============================================================ */

// const DealerCard = ({
//   dealer,
//   onApprove,
//   onDelete,
// }) => {
//   return (
//     <div className="p-4 hover:bg-slate-50 transition">
//       <div className="flex items-start justify-between gap-3 mb-3">
//         <div className="flex items-center gap-2 min-w-0">
//           <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
//             <Building2 className="w-4 h-4 text-slate-500" />
//           </div>

//           <div className="min-w-0">
//             <h4 className="text-sm font-medium text-slate-900 truncate">
//               {dealer.fullName || "Dealer"}
//             </h4>

//             <p className="flex items-center gap-1 mt-0.5 text-[11px] text-slate-500 truncate">
//               <Mail className="w-3 h-3 shrink-0" />

//               {dealer.emailId || "Email not available"}
//             </p>
//           </div>
//         </div>

//         <span className="px-2 py-1 bg-amber-50 border border-amber-100 text-amber-700 rounded-full text-[10px] font-semibold shrink-0">
//           Pending
//         </span>
//       </div>

//       <div className="grid grid-cols-2 gap-2">
//         <button
//           onClick={() => onApprove(dealer._id)}
//           className="flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-600 text-white rounded-lg text-xs font-medium hover:bg-emerald-700 transition"
//         >
//           <UserCheck className="w-3.5 h-3.5" />
//           Approve
//         </button>

//         <button
//           onClick={() => onDelete(dealer._id)}
//           className="flex items-center justify-center gap-1.5 px-3 py-2 border border-red-200 text-red-600 rounded-lg text-xs font-medium hover:bg-red-50 transition"
//         >
//           <Trash2 className="w-3.5 h-3.5" />
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// };

// /* ============================================================
//    PRIORITY ITEM
// ============================================================ */

// const PriorityItem = ({ label, value }) => {
//   return (
//     <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100">
//       <span className="text-xs sm:text-sm font-medium text-slate-600">
//         {label}
//       </span>

//       <span className="text-sm sm:text-base font-bold text-slate-900">
//         {value}
//       </span>
//     </div>
//   );
// };

// /* ============================================================
//    LOADING
// ============================================================ */

// const LoadingState = () => {
//   return (
//     <div className="py-12 text-center">
//       <div className="inline-block w-6 h-6 rounded-full border-2 border-slate-200 border-t-blue-600 animate-spin" />

//       <p className="mt-3 text-xs text-slate-500">
//         Loading applications...
//       </p>
//     </div>
//   );
// };

// /* ============================================================
//    EMPTY STATE
// ============================================================ */

// const EmptyState = ({
//   title,
//   subtitle,
//   compact = false,
// }) => {
//   return (
//     <div
//       className={`text-center px-5 ${
//         compact ? "py-8" : "py-12"
//       }`}
//     >
//       <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
//         <AlertCircle className="w-5 h-5 text-slate-400" />
//       </div>

//       <p className="text-sm font-medium text-slate-800">
//         {title}
//       </p>

//       <p className="text-xs text-slate-500 mt-1">
//         {subtitle}
//       </p>
//     </div>
//   );
// };

// export default AdminHome;


import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Mail,
  ShieldCheck,
  UserCheck,
  Users,
  XCircle,
  AlertCircle,
  Car,
  LogOut,
} from "lucide-react";

const AdminHome = () => {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingApplicationId, setLoadingApplicationId] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("executiveToken");
    localStorage.removeItem("token");
    localStorage.removeItem("executiveId");
    navigate("/login");
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const token =
        localStorage.getItem("executiveToken") ||
        localStorage.getItem("adminToken");

      const executiveId = localStorage.getItem("executiveId");

      if (!token || !executiveId) {
        console.log("Missing token or executiveId");
        setLoading(false);
        return;
      }

      const res = await fetch(
        `https://insurance-backend-eufn.onrender.com/api/application/executive/${executiveId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (res.ok) {
        setApplications(data || []);
      } else {
        console.log(data.message || "Failed to fetch applications");
        setApplications([]);
      }
    } catch (error) {
      console.log("Fetch error:", error);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (id) => {
    const token =
      localStorage.getItem("adminToken") ||
      localStorage.getItem("token");

    if (!token) {
      console.warn("No admin token found in localStorage");
      return;
    }

    try {
      setLoadingApplicationId(id);

      const res = await fetch(
        `https://insurance-backend-eufn.onrender.com/api/application/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      if (res.ok && data) {
        navigate(`/executive/application-detail/${id}`, {
          state: { application: data },
        });
      } else {
        console.error("Failed to fetch application details:", data);
      }
    } catch (err) {
      console.error("Error fetching application details:", err);
    } finally {
      setLoadingApplicationId(null);
    }
  };

  const stats = useMemo(() => {
    const pending = applications.filter(
      (app) => (app.status || "pending") === "pending"
    ).length;

    const approved = applications.filter(
      (app) => app.status === "approved"
    ).length;

    const rejected = applications.filter(
      (app) => app.status === "rejected"
    ).length;

    return {
      total: applications.length,
      pending,
      approved,
      rejected,
    };
  }, [applications]);

  const pendingApplications = useMemo(
    () =>
      applications.filter(
        (app) => (app.status || "pending") === "pending"
      ),
    [applications]
  );

  const latestPendingApplications = useMemo(
    () =>
      [...pendingApplications]
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        )
        .slice(0, 6),
    [pendingApplications]
  );

  const completedReviews = stats.approved + stats.rejected;

  return (
    <div className="min-h-screen bg-[#f8fafc]">

      {/* =====================================================
          FIXED / STICKY EXECUTIVE NAVBAR
      ====================================================== */}
      <header className="sticky top-0 z-[100] w-full bg-white border-b border-slate-200/50 shadow-sm backdrop-blur-sm bg-opacity-95">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] sm:h-[72px]">
          <div className="h-full flex items-center justify-between gap-4">

            {/* =================================================
                LEFT SIDE - BRAND
            ================================================== */}
            <div className="flex items-center gap-3 min-w-0 flex-1">

              {/* Logo */}
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-md shrink-0 hover:shadow-lg transition-shadow">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>

              {/* Brand Text */}
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-snug truncate">
                  Executive Dashboard
                </h1>
                <p className="hidden sm:block text-xs text-slate-500 leading-tight">
                  Policy & Dealer Management
                </p>
              </div>
            </div>

            {/* =================================================
                RIGHT SIDE - ACTIONS
            ================================================== */}
            <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">

              {/* Online Status - Hide on mobile */}
              <div className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-pulse" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="hidden lg:inline">Online</span>
              </div>

              {/* Profile Section - Hide on small screens */}
              <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200 flex items-center justify-center">
                    <UserCheck className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-xs font-semibold text-slate-900 leading-tight">
                      Executive
                    </p>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Administrator
                    </p>
                  </div>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                title="Logout from your account"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-1.5
                  h-10
                  px-2.5
                  sm:px-3.5
                  rounded-lg
                  border
                  border-slate-200
                  bg-white
                  text-slate-600
                  font-medium
                  text-xs
                  sm:text-sm
                  hover:border-red-300
                  hover:bg-red-50
                  hover:text-red-600
                  active:bg-red-100
                  transition-all
                  duration-200
                "
              >
                <LogOut className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                <span className="hidden xs:inline">Logout</span>
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* ===================================================
            STAT CARDS
        ==================================================== */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

          <StatCard
            label="Total Policies"
            value={stats.total}
            icon={<FileText className="w-5 h-5" />}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
          />

          <StatCard
            label="Pending Review"
            value={stats.pending}
            icon={<Clock className="w-5 h-5" />}
            iconBg="bg-amber-50"
            iconColor="text-amber-600"
          />

          <StatCard
            label="Approved"
            value={stats.approved}
            icon={<CheckCircle2 className="w-5 h-5" />}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
          />

          <StatCard
            label="Declined"
            value={stats.rejected}
            icon={<XCircle className="w-5 h-5" />}
            iconBg="bg-red-50"
            iconColor="text-red-600"
          />

        </div>

        {/* ===================================================
            CONTENT
        ==================================================== */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

          {/* =================================================
              APPLICATIONS
          ================================================== */}
          <section className="xl:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden">

            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">

              <div className="flex items-center gap-3">

                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Pending Policy Files
                  </h3>

                  <p className="text-xs text-slate-500 mt-0.5">
                    Applications waiting for review
                  </p>
                </div>

              </div>

              <Link
                to="/admin/pending-applications"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                View All
                <ArrowUpRight className="w-4 h-4" />
              </Link>

            </div>

            {/* Small Summary */}
            <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50">

              <SmallMetric
                label="Pending Files"
                value={pendingApplications.length}
              />

              <SmallMetric
                label="Need Review"
                value={stats.pending}
                valueClass="text-amber-600"
              />

              <SmallMetric
                label="Completed"
                value={completedReviews}
                valueClass="text-emerald-600"
              />

            </div>

            {/* Application List */}
            <div className="max-h-[560px] overflow-y-auto divide-y divide-slate-100">

              {loading ? (
                <LoadingState />
              ) : latestPendingApplications.length > 0 ? (
                latestPendingApplications.map((app) => (
                  <ApplicationRow
                    key={app._id}
                    app={app}
                    isLoading={loadingApplicationId === app._id}
                    onViewDetails={handleViewDetails}
                  />
                ))
              ) : (
                <EmptyState
                  title="No pending applications"
                  subtitle="All policy files have been reviewed."
                />
              )}

            </div>
          </section>

          {/* =================================================
              RIGHT SIDE
          ================================================== */}
          <div className="space-y-5">

            {/* =================================================
                WORK SUMMARY
            ================================================== */}
            <section className="bg-white border border-slate-200 rounded-xl p-5">

              <div className="flex items-center gap-3 mb-4">

                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-slate-600" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Work Summary
                  </h3>

                  <p className="text-xs text-slate-500 mt-0.5">
                    Current workload
                  </p>
                </div>

              </div>

              <div className="space-y-2">

                <PriorityItem
                  label="Policy files waiting"
                  value={stats.pending}
                />

                <PriorityItem
                  label="Completed reviews"
                  value={completedReviews}
                />

              </div>

            </section>

          </div>
        </div>
      </main>
    </div>
  );
};

/* ============================================================
   STAT CARD
============================================================ */

const StatCard = ({
  label,
  value,
  icon,
  iconBg,
  iconColor,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">

      <div className="flex items-center justify-between gap-3">

        <div className="min-w-0">

          <p className="text-xs sm:text-sm font-medium text-slate-500 truncate">
            {label}
          </p>

          <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {value}
          </p>

        </div>

        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconBg} ${iconColor}`}
        >
          {icon}
        </div>

      </div>
    </div>
  );
};

/* ============================================================
   SMALL METRIC
============================================================ */

const SmallMetric = ({
  label,
  value,
  valueClass = "text-slate-900",
}) => {
  return (
    <div className="px-4 py-3 border-r last:border-r-0 border-slate-200">

      <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
        {label}
      </p>

      <p className={`text-lg sm:text-xl font-bold mt-1 ${valueClass}`}>
        {value}
      </p>

    </div>
  );
};

/* ============================================================
   APPLICATION ROW
============================================================ */

const ApplicationRow = ({
  app,
  isLoading,
  onViewDetails,
}) => {
  const statusColors = {
    pending: "bg-amber-50 text-amber-700 border-amber-100",
    approved:
      "bg-emerald-50 text-emerald-700 border-emerald-100",
    rejected:
      "bg-red-50 text-red-700 border-red-100",
  };

  const status = app.status || "pending";

  return (
    <div className="px-5 py-4 hover:bg-slate-50 transition">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        {/* Details */}
        <div className="min-w-0 flex-1">

          <div className="flex items-center gap-2 flex-wrap mb-2">

            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              <Car className="w-4 h-4 text-slate-500" />
            </div>

            <h4 className="text-sm font-semibold text-slate-900">
              {app.carNo || "Unknown Vehicle"}
            </h4>

            <span
              className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold capitalize ${
                statusColors[status] || statusColors.pending
              }`}
            >
              {status}
            </span>

          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">

            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              {app.user?.fullName || "Dealer not available"}
            </span>

            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              Type: {app.tp || "N/A"}
            </span>

            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />

              {app.createdAt
                ? new Date(app.createdAt).toLocaleDateString()
                : "N/A"}
            </span>

          </div>

          {app.otherDetails && (
            <p className="text-xs text-slate-400 mt-2 line-clamp-2">
              {app.otherDetails}
            </p>
          )}

        </div>

        {/* Button */}
        <button
          onClick={() => onViewDetails(app._id)}
          disabled={isLoading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 text-white text-xs sm:text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          <Eye className="w-4 h-4" />

          {isLoading ? "Loading..." : "View Details"}
        </button>

      </div>
    </div>
  );
};

/* ============================================================
   PRIORITY ITEM
============================================================ */

const PriorityItem = ({ label, value }) => {
  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100">

      <span className="text-xs sm:text-sm font-medium text-slate-600">
        {label}
      </span>

      <span className="text-sm sm:text-base font-bold text-slate-900">
        {value}
      </span>

    </div>
  );
};

/* ============================================================
   LOADING
============================================================ */

const LoadingState = () => {
  return (
    <div className="py-12 text-center">

      <div className="inline-block w-6 h-6 rounded-full border-2 border-slate-200 border-t-blue-600 animate-spin" />

      <p className="mt-3 text-xs text-slate-500">
        Loading applications...
      </p>

    </div>
  );
};

/* ============================================================
   EMPTY STATE
============================================================ */

const EmptyState = ({
  title,
  subtitle,
  compact = false,
}) => {
  return (
    <div
      className={`text-center px-5 ${
        compact ? "py-8" : "py-12"
      }`}
    >

      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
        <AlertCircle className="w-5 h-5 text-slate-400" />
      </div>

      <p className="text-sm font-medium text-slate-800">
        {title}
      </p>

      <p className="text-xs text-slate-500 mt-1">
        {subtitle}
      </p>

    </div>
  );
};

export default AdminHome;

