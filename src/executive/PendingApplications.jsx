// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { Activity, Calendar, Eye, FileText, Search, Filter, ChevronRight, Clock, User, Car } from "lucide-react";
// // import ApplicationDetail from "./applicationDetail";

// // const PendingApplications = () => {
// //   const [applications, setApplications] = useState([]);
// //   const navigate = useNavigate();
// //   const [loading, setLoading] = useState(true);
// //   const [loadingApplicationId, setLoadingApplicationId] = useState(null);
// //   const [search, setSearch] = useState("");
// //   const [filterType, setFilterType] = useState("all");
 
// //   useEffect(() => {
// //     fetchApplications();  
// //   }, []);

// //   const fetchApplications = async () => {
// //     try {
// //       setLoading(true);
// //       const token = localStorage.getItem("executiveToken") || localStorage.getItem("token");
// //       const executiveId = localStorage.getItem("executiveId");
      
// //       if (!token) {
// //         setApplications([]);
// //         return;
// //       }

// //       const res = await fetch(
// //         `https://insurance-backend-eufn.onrender.com/api/application/executive/${executiveId}`,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //     const data = await res.json();
// // const allApps = Array.isArray(data) ? data : [];

// // // executive ne assign thayeli badhi applications
// // setApplications(allApps);
// //     } catch (err) {
// //       console.error("Fetch error:", err);
// //       setApplications([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleViewDetails = async (id) => {
// //     const token = localStorage.getItem("executiveToken") || localStorage.getItem("token");

// //     if (!token) {
// //       console.warn("No token found");
// //       return;
// //     }

// //     try {
// //       setLoadingApplicationId(id);
// //       const res = await fetch(
// //         `https://insurance-backend-eufn.onrender.com/api/application/${id}`,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       const data = await res.json();

// //       if (!res.ok) {
// //         console.error(data?.message || "Access denied");
// //         return;
// //       }

// //       navigate(`/executive/application-detail/${id}`, { state: { application: data } });
// //     } catch (err) {
// //       console.error("Error fetching application details:", err);
// //     } finally {
// //       setLoadingApplicationId(null);
// //     }
// //   };

// //   const filteredApplications = applications.filter((app) => {
// //     const matchesSearch = search.toLowerCase() === "" || 
// //       app.carNo?.toLowerCase().includes(search.toLowerCase()) ||
// //       app.tp?.toLowerCase().includes(search.toLowerCase()) ||
// //       app.otherDetails?.toLowerCase().includes(search.toLowerCase()) ||
// //       app.user?.fullName?.toLowerCase().includes(search.toLowerCase());
    
// //     const matchesFilter = filterType === "all" || app.tp?.toLowerCase() === filterType.toLowerCase();
    
// //     return matchesSearch && matchesFilter;
// //   });

// //   const getPolicyTypes = () => {
// //     const types = ["all", ...new Set(applications.map(app => app.tp).filter(Boolean))];
// //     return types;
// //   };

  

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
// //       {/* Header Section */}
// //       <div className="mb-8">
// //         <div className="flex items-center justify-between">
// //           <div>
// //             <h1 className="text-4xl font-bold text-gray-900 tracking-tight">All Applications</h1>
// //             <p className="text-gray-500 mt-2">Review and manage insurance applications</p>
// //           </div>
// //           <div className="bg-white rounded-xl shadow-sm px-6 py-3">
// //             <div className="flex items-center gap-2">
// //               <Clock className="w-5 h-5 text-orange-500" />
// //           <span className="text-sm font-medium text-gray-600">
// //   Total: {applications.length}
// // </span>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Search and Filter Bar */}
// //       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
// //         <div className="flex flex-col md:flex-row gap-4">
// //           <div className="flex-1 relative">
// //             <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
// //             <input
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //               placeholder="Search by vehicle number, dealer name, or policy type..."
// //               className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
// //             />
// //           </div>
// //           <div className="flex gap-2">
// //             <div className="relative">
// //               <select
// //                 value={filterType}
// //                 onChange={(e) => setFilterType(e.target.value)}
// //                 className="appearance-none pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer text-gray-700"
// //               >
// //                 {getPolicyTypes().map(type => (
// //                   <option key={type} value={type}>
// //                     {type === "all" ? "All Types" : type}
// //                   </option>
// //                 ))}
// //               </select>
// //               <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Applications Grid */}
// //       <div className="grid gap-4">
// //         {loading ? (
// //           <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
// //             <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
// //             <p className="text-gray-500 mt-4">Loading applications...</p>
// //           </div>
// //         ) : filteredApplications.length > 0 ? (
// //           filteredApplications.map((app) => (
// //             <div
// //               key={app._id}
// //               className="group bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden"
// //             >
// //               <div className="p-6">
// //                 <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
// //                   {/* Left Section - Main Info */}
// //                   <div className="flex-1">
// //                     <div className="flex items-center gap-3 mb-3">
// //                       <div className="p-2 bg-blue-50 rounded-xl">
// //                         <Car className="w-5 h-5 text-blue-600" />
// //                       </div>
// //                       <h3 className="text-xl font-bold text-gray-900">{app.carNo || "Unknown Vehicle"}</h3>
// //                      <span
// //   className={`px-2 py-1 text-xs font-medium rounded-full ${
// //     app.status === "approved"
// //       ? "bg-green-50 text-green-600"
// //       : app.status === "rejected"
// //       ? "bg-red-50 text-red-600"
// //       : app.status === "completed"
// //       ? "bg-purple-50 text-purple-600"
// //       : "bg-yellow-50 text-yellow-600"
// //   }`}
// // >
// //   {app.status || "Pending"}
// // </span>
// //                     </div>
                    
// //                     <div className="flex items-center gap-2 text-gray-600 mb-2">
// //                       <User className="w-4 h-4" />
// //                       <span className="text-sm">{app.user?.fullName || "Dealer name not available"}</span>
// //                     </div>
                    
// //                     <div className="flex flex-wrap gap-2 mt-3">
// //                       <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-lg text-xs font-medium text-gray-600">
// //                         <Activity className="w-3 h-3" />
// //                         Type: {app.tp || "N/A"}
// //                       </span>
// //                       <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-lg text-xs font-medium text-gray-600">
// //                         <FileText className="w-3 h-3" />
// //                         {app.otherDetails || "No details"}
// //                       </span>
// //                       <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-lg text-xs font-medium text-gray-600">
// //                         <Calendar className="w-3 h-3" />
// //                         {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : "N/A"}
// //                       </span>
// //                     </div>
// //                   </div>

// //                   {/* Right Section - Action Button */}
// //                   <div className="lg:text-right">
// //                     <button
// //                       onClick={() => handleViewDetails(app._id)}
// //                       disabled={loadingApplicationId === app._id}
// //                       className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
// //                     >
// //                       {loadingApplicationId === app._id ? (
// //                         <>
// //                           <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
// //                           Loading...
// //                         </>
// //                       ) : (
// //                         <>
// //                           View Details
// //                           <ChevronRight className="w-4 h-4" />
// //                         </>
// //                       )}
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           ))
// //         ) : (
// //           <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
// //             <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
// //               <FileText className="w-8 h-8 text-gray-400" />
// //             </div>
// //             <p className="text-gray-500 font-medium">No applications found</p>
// //             <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter</p>
// //           </div>
// //         )}
// //       </div>

// //       {/* Stats Footer */}
// //       {!loading && filteredApplications.length > 0 && (
// //         <div className="mt-6 text-center text-sm text-gray-500">
// //           Showing {filteredApplications.length} of {applications.length} pending applications
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default PendingApplications;

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Activity,
//   Calendar,
//   ChevronRight,
//   Clock,
//   FileText,
//   Filter,
//   Search,
//   User,
//   Car,
// } from "lucide-react";

// const PendingApplications = () => {
//   const [applications, setApplications] = useState([]);
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);
//   const [loadingApplicationId, setLoadingApplicationId] = useState(null);
//   const [search, setSearch] = useState("");
//   const [filterType, setFilterType] = useState("all");

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const fetchApplications = async () => {
//     try {
//       setLoading(true);

//       const token =
//         localStorage.getItem("executiveToken") ||
//         localStorage.getItem("token");

//       const executiveId = localStorage.getItem("executiveId");

//       if (!token) {
//         setApplications([]);
//         return;
//       }

//       const res = await fetch(
//         `https://insurance-backend-eufn.onrender.com/api/application/executive/${executiveId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       const data = await res.json();
//       const allApps = Array.isArray(data) ? data : [];

//       setApplications(allApps);
//     } catch (err) {
//       console.error("Fetch error:", err);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleViewDetails = async (id) => {
//     const token =
//       localStorage.getItem("executiveToken") ||
//       localStorage.getItem("token");

//     if (!token) {
//       console.warn("No token found");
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

//       if (!res.ok) {
//         console.error(data?.message || "Access denied");
//         return;
//       }

//       navigate(`/executive/application-detail/${id}`, {
//         state: { application: data },
//       });
//     } catch (err) {
//       console.error("Error fetching application details:", err);
//     } finally {
//       setLoadingApplicationId(null);
//     }
//   };

//   const filteredApplications = applications.filter((app) => {
//     const searchValue = search.toLowerCase();

//     const matchesSearch =
//       searchValue === "" ||
//       app.carNo?.toLowerCase().includes(searchValue) ||
//       app.tp?.toLowerCase().includes(searchValue) ||
//       app.otherDetails?.toLowerCase().includes(searchValue) ||
//       app.user?.fullName?.toLowerCase().includes(searchValue);

//     const matchesFilter =
//       filterType === "all" ||
//       app.tp?.toLowerCase() === filterType.toLowerCase();

//     return matchesSearch && matchesFilter;
//   });

//   const getPolicyTypes = () => {
//     return [
//       "all",
//       ...new Set(applications.map((app) => app.tp).filter(Boolean)),
//     ];
//   };

//   const getStatusClass = (status) => {
//     switch (status) {
//       case "approved":
//         return "bg-green-50 text-green-700";
//       case "rejected":
//         return "bg-red-50 text-red-700";
//       case "completed":
//         return "bg-purple-50 text-purple-700";
//       default:
//         return "bg-yellow-50 text-yellow-700";
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//         <div>
//           <h1 className="text-2xl font-semibold text-gray-900">
//             All Applications
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Review and manage insurance applications
//           </p>
//         </div>

//         <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2">
//           <Clock className="w-4 h-4 text-gray-500" />
//           <span className="text-sm text-gray-600">
//             Total:{" "}
//             <span className="font-semibold text-gray-900">
//               {applications.length}
//             </span>
//           </span>
//         </div>
//       </div>

//       {/* Search & Filter */}
//       <div className="bg-white border border-gray-200 rounded-lg p-4 mb-5">
//         <div className="flex flex-col md:flex-row gap-3">
//           {/* Search */}
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search applications..."
//               className="w-full h-10 pl-10 pr-3 text-sm border border-gray-200 rounded-md bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
//             />
//           </div>

//           {/* Filter */}
//           <div className="relative">
//             <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />

//             <select
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//               className="h-10 pl-9 pr-8 min-w-[150px] text-sm border border-gray-200 rounded-md bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
//             >
//               {getPolicyTypes().map((type) => (
//                 <option key={type} value={type}>
//                   {type === "all" ? "All Types" : type}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Applications */}
//       <div className="space-y-3">
//         {loading ? (
//           <div className="bg-white border border-gray-200 rounded-lg p-10 text-center">
//             <div className="inline-block animate-spin rounded-full h-7 w-7 border-2 border-gray-300 border-t-blue-600" />
//             <p className="text-sm text-gray-500 mt-3">
//               Loading applications...
//             </p>
//           </div>
//         ) : filteredApplications.length > 0 ? (
//           filteredApplications.map((app) => (
//             <div
//               key={app._id}
//               className="bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
//             >
//               <div className="p-4 md:p-5">
//                 <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
//                   {/* Application Info */}
//                   <div className="min-w-0 flex-1">
//                     <div className="flex flex-wrap items-center gap-2 mb-2">
//                       <div className="flex items-center gap-2">
//                         <div className="w-8 h-8 rounded-md bg-blue-50 flex items-center justify-center">
//                           <Car className="w-4 h-4 text-blue-600" />
//                         </div>

//                         <h3 className="font-semibold text-gray-900">
//                           {app.carNo || "Unknown Vehicle"}
//                         </h3>
//                       </div>

//                       <span
//                         className={`px-2 py-1 text-xs font-medium rounded-md ${getStatusClass(
//                           app.status
//                         )}`}
//                       >
//                         {app.status || "Pending"}
//                       </span>
//                     </div>

//                     {/* User */}
//                     <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
//                       <User className="w-4 h-4 text-gray-400" />
//                       <span>
//                         {app.user?.fullName || "Dealer name not available"}
//                       </span>
//                     </div>

//                     {/* Details */}
//                     <div className="flex flex-wrap gap-2">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-50 border border-gray-100 rounded-md text-xs text-gray-600">
//                         <Activity className="w-3.5 h-3.5 text-gray-400" />
//                         Type: {app.tp || "N/A"}
//                       </span>

//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-50 border border-gray-100 rounded-md text-xs text-gray-600">
//                         <FileText className="w-3.5 h-3.5 text-gray-400" />
//                         {app.otherDetails || "No details"}
//                       </span>

//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-50 border border-gray-100 rounded-md text-xs text-gray-600">
//                         <Calendar className="w-3.5 h-3.5 text-gray-400" />
//                         {app.createdAt
//                           ? new Date(app.createdAt).toLocaleDateString()
//                           : "N/A"}
//                       </span>
//                     </div>
//                   </div>

//                   {/* Action */}
//                   <div className="flex lg:justify-end">
//                     <button
//                       onClick={() => handleViewDetails(app._id)}
//                       disabled={loadingApplicationId === app._id}
//                       className="inline-flex items-center justify-center gap-2 w-full lg:w-auto px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       {loadingApplicationId === app._id ? (
//                         <>
//                           <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
//                           Loading...
//                         </>
//                       ) : (
//                         <>
//                           View Details
//                           <ChevronRight className="w-4 h-4" />
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <div className="bg-white border border-gray-200 rounded-lg p-10 text-center">
//             <div className="w-12 h-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-3">
//               <FileText className="w-6 h-6 text-gray-400" />
//             </div>

//             <p className="text-sm font-medium text-gray-700">
//               No applications found
//             </p>

//             <p className="text-xs text-gray-400 mt-1">
//               Try adjusting your search or filter
//             </p>
//           </div>
//         )}
//       </div>

//       {/* Footer */}
//       {!loading && filteredApplications.length > 0 && (
//         <div className="mt-5 text-center text-xs text-gray-500">
//           Showing {filteredApplications.length} of {applications.length}{" "}
//           applications
//         </div>
//       )}
//     </div>
//   );
// };

// export default PendingApplications;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  Calendar,
  ChevronRight,
  Clock,
  FileText,
  Filter,
  Search,
  User,
  Car,
} from "lucide-react";

const PendingApplications = () => {
  const [applications, setApplications] = useState([]);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [loadingApplicationId, setLoadingApplicationId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    fetchApplications();
  }, []);

  // ============================================================
  // FETCH APPLICATIONS
  // ============================================================
  const fetchApplications = async () => {
    try {
      setLoading(true);

      const token =
        localStorage.getItem("executiveToken") ||
        localStorage.getItem("token");

      const executiveId = localStorage.getItem("executiveId");

      if (!token) {
        setApplications([]);
        return;
      }

      const res = await fetch(
        `https://insurance-backend-eufn.onrender.com/api/application/executive/${executiveId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();
      const allApps = Array.isArray(data) ? data : [];

      setApplications(allApps);
    } catch (err) {
      console.error("Fetch error:", err);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // VIEW APPLICATION DETAILS
  // ============================================================
  const handleViewDetails = async (id) => {
    const token =
      localStorage.getItem("executiveToken") ||
      localStorage.getItem("token");

    if (!token) {
      console.warn("No token found");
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

      if (!res.ok) {
        console.error(data?.message || "Access denied");
        return;
      }

      navigate(`/executive/application-detail/${id}`, {
        state: {
          application: data,
        },
      });
    } catch (err) {
      console.error("Error fetching application details:", err);
    } finally {
      setLoadingApplicationId(null);
    }
  };

  // ============================================================
  // FILTER APPLICATIONS
  // ============================================================
  const filteredApplications = applications.filter((app) => {
    const searchValue = search.toLowerCase().trim();

    const matchesSearch =
      searchValue === "" ||
      app.carNo?.toLowerCase().includes(searchValue) ||
      app.tp?.toLowerCase().includes(searchValue) ||
      app.otherDetails?.toLowerCase().includes(searchValue) ||
      app.user?.fullName?.toLowerCase().includes(searchValue);

    const matchesFilter =
      filterType === "all" ||
      app.tp?.toLowerCase() === filterType.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  // ============================================================
  // POLICY TYPES
  // ============================================================
  const getPolicyTypes = () => {
    return [
      "all",
      ...new Set(
        applications
          .map((app) => app.tp)
          .filter(Boolean)
      ),
    ];
  };

  // ============================================================
  // STATUS STYLE
  // ============================================================
  const getStatusClass = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-50 text-green-700 border-green-200";

      case "rejected":
        return "bg-red-50 text-red-700 border-red-200";

      case "completed":
        return "bg-purple-50 text-purple-700 border-purple-200";

      default:
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa]">

      {/* ==========================================================
          FIXED TOP NAVBAR
          ========================================================== */}
      <header className="fixed top-0 left-0 right-0 z-[100] h-[72px] bg-white border-b border-gray-200">

        <div className="h-full px-5 md:px-7 flex items-center justify-between">

          {/* LEFT - BRAND */}
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>

            <div>
              <h1 className="text-[15px] font-semibold text-gray-900 leading-tight">
                Insurance
              </h1>

              <p className="text-xs text-gray-500 mt-0.5">
                Executive Panel
              </p>
            </div>

          </div>

          {/* RIGHT - USER */}
          <div className="flex items-center gap-3">

            <div className="hidden sm:flex items-center gap-2 h-11 px-4 bg-white border border-gray-200 rounded-lg">
              <User className="w-[17px] h-[17px] text-gray-500" />

              <span className="text-sm font-medium text-gray-700">
                Executive
              </span>
            </div>

            <div className="w-11 h-11 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
              <User className="w-[18px] h-[18px] text-blue-600" />
            </div>

          </div>

        </div>
      </header>

      {/* ==========================================================
          PAGE
          pt-[72px] prevents content from going behind navbar
          ========================================================== */}
      <main className="pt-[72px]">

        <div className="px-4 sm:px-6 lg:px-8 py-7">

          {/* ======================================================
              PAGE HEADER
              ====================================================== */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

            <div>
              <h2 className="text-2xl md:text-[26px] font-semibold text-gray-900">
                All Applications
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Review and manage insurance applications
              </p>
            </div>

            {/* TOTAL APPLICATIONS */}
            <div className="inline-flex items-center gap-2 self-start sm:self-auto bg-white border border-gray-200 rounded-lg px-4 py-2.5">

              <Clock className="w-4 h-4 text-gray-500" />

              <span className="text-sm text-gray-500">
                Total:
              </span>

              <span className="text-sm font-semibold text-gray-900">
                {applications.length}
              </span>

            </div>

          </div>

          {/* ======================================================
              SEARCH + FILTER
              ====================================================== */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">

            <div className="flex flex-col md:flex-row gap-3">

              {/* SEARCH */}
              <div className="relative flex-1">

                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-gray-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by vehicle, dealer, policy type..."
                  className="
                    w-full
                    h-11
                    pl-10
                    pr-4
                    text-sm
                    text-gray-700
                    placeholder:text-gray-400
                    bg-gray-50
                    border border-gray-200
                    rounded-lg
                    outline-none
                    transition
                    focus:bg-white
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                />

              </div>

              {/* FILTER */}
              <div className="relative md:w-[190px]">

                <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-gray-400 pointer-events-none" />

                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="
                    w-full
                    h-11
                    pl-10
                    pr-8
                    text-sm
                    text-gray-700
                    bg-gray-50
                    border border-gray-200
                    rounded-lg
                    outline-none
                    cursor-pointer
                    appearance-none
                    focus:bg-white
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                >
                  {getPolicyTypes().map((type) => (
                    <option key={type} value={type}>
                      {type === "all" ? "All Types" : type}
                    </option>
                  ))}
                </select>

                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 rotate-90 text-gray-400 pointer-events-none" />

              </div>

            </div>

          </div>

          {/* ======================================================
              APPLICATIONS
              ====================================================== */}
          <div className="space-y-3">

            {/* LOADING */}
            {loading ? (

              <div className="bg-white border border-gray-200 rounded-lg py-14 text-center">

                <div className="inline-block animate-spin rounded-full h-7 w-7 border-2 border-gray-300 border-t-blue-600" />

                <p className="text-sm text-gray-500 mt-3">
                  Loading applications...
                </p>

              </div>

            ) : filteredApplications.length > 0 ? (

              /* ==================================================
                 APPLICATION LIST
                 ================================================== */
              filteredApplications.map((app) => (

                <div
                  key={app._id}
                  className="
                    bg-white
                    border border-gray-200
                    rounded-lg
                    transition-all
                    duration-200
                    hover:border-blue-200
                    hover:shadow-sm
                  "
                >

                  <div className="p-4 md:p-5">

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                      {/* ==================================================
                          LEFT APPLICATION INFORMATION
                          ================================================== */}
                      <div className="min-w-0 flex-1">

                        {/* VEHICLE + STATUS */}
                        <div className="flex flex-wrap items-center gap-2 mb-2.5">

                          <div className="flex items-center gap-2.5">

                            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                              <Car className="w-[17px] h-[17px] text-blue-600" />
                            </div>

                            <h3 className="text-[15px] md:text-base font-semibold text-gray-900">
                              {app.carNo || "Unknown Vehicle"}
                            </h3>

                          </div>

                          <span
                            className={`
                              px-2.5
                              py-1
                              text-xs
                              font-medium
                              rounded-md
                              border
                              ${getStatusClass(app.status)}
                            `}
                          >
                            {app.status || "Pending"}
                          </span>

                        </div>

                        {/* DEALER */}
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">

                          <User className="w-4 h-4 text-gray-400 shrink-0" />

                          <span>
                            {app.user?.fullName ||
                              "Dealer name not available"}
                          </span>

                        </div>

                        {/* ==================================================
                            APPLICATION META INFORMATION
                            ================================================== */}
                        <div className="flex flex-wrap gap-2">

                          {/* TYPE */}
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-50 border border-gray-100 rounded-md">

                            <Activity className="w-3.5 h-3.5 text-gray-400" />

                            <span className="text-xs text-gray-600">
                              Type: {app.tp || "N/A"}
                            </span>

                          </div>

                          {/* DETAILS */}
                          <div className="inline-flex items-center gap-1.5 max-w-full px-2.5 py-1.5 bg-gray-50 border border-gray-100 rounded-md">

                            <FileText className="w-3.5 h-3.5 text-gray-400 shrink-0" />

                            <span className="text-xs text-gray-600 truncate max-w-[220px] sm:max-w-[300px]">
                              {app.otherDetails || "No details"}
                            </span>

                          </div>

                          {/* DATE */}
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-50 border border-gray-100 rounded-md">

                            <Calendar className="w-3.5 h-3.5 text-gray-400" />

                            <span className="text-xs text-gray-600">
                              {app.createdAt
                                ? new Date(
                                    app.createdAt
                                  ).toLocaleDateString()
                                : "N/A"}
                            </span>

                          </div>

                        </div>

                      </div>

                      {/* ==================================================
                          VIEW DETAILS BUTTON
                          ================================================== */}
                      <div className="w-full lg:w-auto">

                        <button
                          type="button"
                          onClick={() =>
                            handleViewDetails(app._id)
                          }
                          disabled={
                            loadingApplicationId === app._id
                          }
                          className="
                            w-full
                            lg:w-auto
                            min-w-[145px]
                            h-10
                            px-4
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            bg-blue-600
                            hover:bg-blue-700
                            active:bg-blue-800
                            text-white
                            text-sm
                            font-medium
                            rounded-md
                            transition-colors
                            disabled:opacity-50
                            disabled:cursor-not-allowed
                          "
                        >

                          {loadingApplicationId === app._id ? (

                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />

                              <span>
                                Loading...
                              </span>
                            </>

                          ) : (

                            <>
                              <span>
                                View Details
                              </span>

                              <ChevronRight className="w-4 h-4" />
                            </>

                          )}

                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              ))

            ) : (

              /* ==================================================
                 EMPTY STATE
                 ================================================== */
              <div className="bg-white border border-gray-200 rounded-lg py-14 px-5 text-center">

                <div className="w-12 h-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-3">

                  <FileText className="w-6 h-6 text-gray-400" />

                </div>

                <p className="text-sm font-medium text-gray-700">
                  No applications found
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Try adjusting your search or filter
                </p>

              </div>

            )}

          </div>

          {/* ======================================================
              FOOTER
              ====================================================== */}
          {!loading && filteredApplications.length > 0 && (

            <div className="mt-5 text-center">

              <span className="text-xs text-gray-500">
                Showing{" "}
                <span className="font-medium text-gray-700">
                  {filteredApplications.length}
                </span>{" "}
                of{" "}
                <span className="font-medium text-gray-700">
                  {applications.length}
                </span>{" "}
                applications
              </span>

            </div>

          )}

        </div>

      </main>

    </div>
  );
};

export default PendingApplications;