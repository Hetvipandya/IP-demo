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
  Trash2,
  UserCheck, 
  Users,
  XCircle,
  ChevronRight,
  Building2,
  Car,
  UserCog,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import ApplicationDetail from "./applicationDetail";

const AdminHome = () => {
  const navigate = useNavigate();
  const [dealers, setDealers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingApplicationId, setLoadingApplicationId] = useState(null);
  const [executives, setExecutives] = useState([]);
  const [teamLeaders, setTeamLeaders] = useState([]);
  const [assignModal, setAssignModal] = useState({
    open: false,
    applicationId: null,
    executiveId: null,
  });
  const [assignLoading, setAssignLoading] = useState(false);

  useEffect(() => {
    fetchDealers();
    fetchApplications();
    fetchExecutives();
    fetchTeamLeaders();
  }, []);

  const fetchTeamLeaders = async () => {
    try {
      const token =
        localStorage.getItem("adminToken") ||
        localStorage.getItem("token");

      const res = await fetch(
        "https://insurance-backend-eufn.onrender.com/api/teamleader/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      console.log("TEAM LEADER API:", data);

      setTeamLeaders(
        Array.isArray(data)
          ? data
          : data.teamLeaders || data.data || []
      );
    } catch (err) {
      console.error("Failed to fetch Team Leaders:", err);
    }
  };

  const fetchExecutives = async () => {
    try {
      const token =
        localStorage.getItem("adminToken") ||
        localStorage.getItem("token");

      const res = await fetch(
        "https://insurance-backend-eufn.onrender.com/api/executive",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      console.log("APPLICATION API:", data);

      setExecutives(
        Array.isArray(data) ? data : data.executives || []
      );
    } catch (err) {
      console.error("Failed to fetch executives:", err);
    }
  };

  const handleAssignExecutive = (
    applicationId,
    id,
    role = "executive"
  ) => {
    setAssignModal({
      open: true,
      applicationId,
      executiveId: id,
      role,
    });
  };

  const confirmAssignExecutive = async () => {
    setAssignLoading(true);

    try {
      const { applicationId, executiveId, role } = assignModal;

      const token =
        localStorage.getItem("adminToken") ||
        localStorage.getItem("token");

      const endpoint =
        role === "teamLeader"
          ? `https://insurance-backend-eufn.onrender.com/api/application/assign-teamleader/${applicationId}`
          : `https://insurance-backend-eufn.onrender.com/api/application/assign-executive/${applicationId}`;

      const body =
        role === "teamLeader"
          ? { teamLeaderId: executiveId }
          : { executiveId };

      const res = await fetch(endpoint, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      console.log("ASSIGN TL RESPONSE:", data);

      if (res.ok) {
        setApplications((prev) =>
          prev.map((app) =>
            app._id === applicationId
              ? {
                  ...app,
                  ...(role === "teamLeader"
                    ? {
                        teamLeader:
                          data?.data?.teamLeader ||
                          data.teamLeader || {
                            _id: executiveId,
                          },
                      }
                    : {
                        executive:
                          data?.data?.executive ||
                          data.executive || {
                            _id: executiveId,
                          },
                      }),
                }
              : app
          )
        );

        setAssignModal({
          open: false,
          applicationId: null,
          executiveId: null,
          role: null,
        });
      } else {
        alert(data.message || `Failed to assign ${role}`);
      }
    } catch (err) {
      console.error("Assign TL error:", err);
    } finally {
      setAssignLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      setLoading(true);

      const token =
        localStorage.getItem("adminToken") ||
        localStorage.getItem("token");

      console.log("TOKEN:", token);

      const res = await fetch(
        "https://insurance-backend-eufn.onrender.com/api/application/admin",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      let appsList = [];

      if (Array.isArray(data)) {
        appsList = data;
      } else if (Array.isArray(data.data)) {
        appsList = data.data;
      } else if (Array.isArray(data.applications)) {
        appsList = data.applications;
      } else if (Array.isArray(data.results)) {
        appsList = data.results;
      } else {
        appsList =
          data?.applications ||
          data?.data ||
          data?.results ||
          [];
      }

      console.log("Fetched applications count:", appsList.length);

      setApplications(
        Array.isArray(appsList) ? appsList : []
      );
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDealers = async () => {
    try {
      const res = await fetch(
        "https://insurance-backend-eufn.onrender.com/api/user/dealers"
      );

      const responseData = await res.json();

      const allUsers = Array.isArray(responseData)
        ? responseData
        : responseData.users || [];

      setDealers(
        allUsers.filter(
          (user) => user.role === "dealer"
        )
      );
    } catch (err) {
      console.error("Failed to fetch dealers:", err);
    }
  };

  const handleViewDetails = async (id) => {
    const token =
      localStorage.getItem("adminToken") ||
      localStorage.getItem("token");

    if (!token) {
      console.warn(
        "No admin token found in localStorage"
      );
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
        navigate(
          `/admin/application-detail/${id}`,
          {
            state: {
              application: data,
            },
          }
        );
      } else {
        console.error(
          "Failed to fetch application details:",
          data
        );
      }
    } catch (err) {
      console.error(
        "Error fetching application details:",
        err
      );
    } finally {
      setLoadingApplicationId(null);
    }
  };

  const handleApproval = async (id) => {
    try {
      const res = await fetch(
        `https://insurance-backend-eufn.onrender.com/api/user/approve/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.ok) {
        alert("Dealer Approved Successfully!");
        fetchDealers();
      }
    } catch (err) {
      console.error(
        "Error approving dealer:",
        err
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      const res = await fetch(
        `https://insurance-backend-eufn.onrender.com/api/user/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.ok) {
        setDealers((prev) =>
          prev.filter(
            (dealer) => dealer._id !== id
          )
        );
      }
    } catch (err) {
      console.error(
        "Error deleting dealer:",
        err
      );
    }
  };

  const stats = useMemo(() => {
    const pending = applications.filter(
      (app) =>
        (app.status || "pending") === "pending"
    ).length;

    const approved = applications.filter(
      (app) => app.status === "approved"
    ).length;

    const rejected = applications.filter(
      (app) => app.status === "rejected"
    ).length;

    const approvedDealers = dealers.filter(
      (dealer) => dealer.isApproved
    ).length;

    return {
      total: applications.length,
      pending,
      approved,
      rejected,
      approvedDealers,
      pendingDealers:
        dealers.length - approvedDealers,
    };
  }, [applications, dealers]);

  const latestApplications = useMemo(
    () =>
      [...applications]
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        )
        .slice(0, 6),
    [applications]
  );

  const waitingDealers = dealers
    .filter((dealer) => !dealer.isApproved)
    .slice(0, 5);

  const completedReviews =
    stats.approved + stats.rejected;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">

      {/* ================= ASSIGN MODAL ================= */}
      {assignModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40">
          <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 w-full max-w-md mx-4">

            <div className="text-center">

              <div className="mx-auto flex items-center justify-center h-11 w-11 rounded-lg bg-blue-50 border border-blue-100 mb-4">
                <UserCog className="h-5 w-5 text-blue-600" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Assign Executive
              </h3>

              <p className="text-sm text-slate-500 mb-6">
                Are you sure you want to assign this executive to the application?
              </p>

              <div className="flex gap-3">

                <button
                  onClick={confirmAssignExecutive}
                  disabled={assignLoading}
                  className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition disabled:opacity-50"
                >
                  {assignLoading
                    ? "Assigning..."
                    : "Yes, Assign"}
                </button>

                <button
                  onClick={() =>
                    setAssignModal({
                      open: false,
                      applicationId: null,
                      executiveId: null,
                      role: null,
                    })
                  }
                  className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= HEADER ================= */}
      <div className="mb-6">

        <div className="flex items-center justify-between gap-4 flex-wrap">

          <button
            onClick={() => {
              fetchApplications();
              fetchDealers();
              fetchExecutives();
              fetchTeamLeaders();
            }}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
          >
            Refresh
          </button>

        </div>

        {/* ================= STATS ================= */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          <StatCard
            label="TOTAL LEADS"
            value={stats.total}
            icon={<FileText className="h-5 w-5" />}
            color="blue"
          />

          <StatCard
            label="SUCCESS RATE"
            value={`${(
              (stats.approved /
                Math.max(1, stats.total)) *
              100
            ).toFixed(0)}%`}
            icon={<TrendingUp className="h-5 w-5" />}
            color="green"
          />

          <StatCard
            label="TOTAL COLLECTION"
            value={`₹${applications
              .reduce(
                (s, a) => s + (a.premium || 0),
                0
              )
              .toLocaleString() || "0"}`}
            icon={<Activity className="h-5 w-5" />}
            color="blue"
          />

          <StatCard
            label="OVERDUE LEADS"
            value={0}
            icon={<AlertCircle className="h-5 w-5" />}
            color="red"
          />

        </div>

        {/* ================= STATUS ================= */}
        <div className="mt-5 bg-white rounded-xl border border-slate-200 p-4">

          <h3 className="text-sm font-semibold text-slate-800 mb-3">
            Leads by Status
          </h3>

          <div className="flex flex-wrap gap-2">

            <span className="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-lg text-xs font-semibold">
              Pending: {stats.pending}
            </span>

            <span className="px-3 py-1.5 bg-sky-50 text-sky-700 border border-sky-100 rounded-lg text-xs font-semibold">
              Processing:{" "}
              {Math.max(
                0,
                stats.total -
                  stats.pending -
                  stats.approved -
                  stats.rejected
              )}
            </span>

            <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-xs font-semibold">
              Success: {stats.approved}
            </span>

            <span className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-100 rounded-lg text-xs font-semibold">
              Lost: {stats.rejected}
            </span>

          </div>
        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ================= APPLICATIONS ================= */}
        <div className="lg:col-span-2">

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">

            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="p-2 bg-slate-100 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">
                    Queue
                  </p>

                  <h2 className="text-base font-semibold text-slate-900">
                    Latest Policy Files
                  </h2>
                </div>

              </div>

              <Link
                to="/admin/pending-applications"
                className="flex items-center gap-2 px-3 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition"
              >
                Open Queue
                <ArrowUpRight className="h-4 w-4" />
              </Link>

            </div>

            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">

              {loading ? (
                <div className="p-8 text-center">

                  <div className="inline-block animate-spin rounded-full h-7 w-7 border-b-2 border-slate-700" />

                  <p className="mt-3 text-sm text-slate-500">
                    Loading applications...
                  </p>

                </div>
              ) : latestApplications.length > 0 ? (

                latestApplications.map((app) => (
                  <ApplicationRow
                    key={app._id}
                    app={app}
                    teamLeaders={teamLeaders}
                    executives={executives}
                    isLoading={
                      loadingApplicationId ===
                      app._id
                    }
                    onViewDetails={
                      handleViewDetails
                    }
                    onAssignExecutive={
                      handleAssignExecutive
                    }
                  />
                ))

              ) : (

                <EmptyState
                  title="No applications found"
                  subtitle="New policy files will appear here once dealers submit them."
                />

              )}

            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-5">

          {/* Dealer Approval */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">

            <div className="px-5 py-4 border-b border-slate-200">

              <div className="flex items-center gap-3 mb-2">

                <div className="p-2 bg-slate-100 rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-purple-600" />
                </div>

                <div>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">
                    Control
                  </p>

                  <h2 className="text-base font-semibold text-slate-900">
                    Approval Desk
                  </h2>
                </div>

              </div>

              <div className="grid grid-cols-2 gap-3 mt-3">

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <p className="text-xs text-slate-500 font-semibold">
                    Pending
                  </p>

                  <p className="text-xl font-bold text-slate-900">
                    {stats.pendingDealers}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <p className="text-xs text-slate-500 font-semibold">
                    Approved
                  </p>

                  <p className="text-xl font-bold text-slate-900">
                    {stats.approvedDealers}
                  </p>
                </div>

              </div>
            </div>

            <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">

              {waitingDealers.length > 0 ? (

                waitingDealers.map((dealer) => (
                  <DealerCard
                    key={dealer._id}
                    dealer={dealer}
                    onApprove={handleApproval}
                    onDelete={handleDelete}
                  />
                ))

              ) : (

                <EmptyState
                  title="All dealers approved"
                  subtitle="No dealer account is waiting for approval."
                  compact
                />

              )}

            </div>

            <div className="px-5 py-4 border-t border-slate-200">

              <Link
                to="/admin/dealer-management"
                className="flex items-center justify-center gap-2 w-full px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                Manage All Dealers
                <ChevronRight className="h-4 w-4" />
              </Link>

            </div>

          </div>

          {/* Admin Priorities */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">

            <div className="flex items-center gap-3 mb-4">

              <div className="p-2 bg-slate-100 rounded-lg">
                <Activity className="h-5 w-5 text-blue-600" />
              </div>

              <div>
                <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">
                  Summary
                </p>

                <h3 className="text-base font-semibold text-slate-900">
                  Admin Priorities
                </h3>
              </div>

            </div>

            <div className="space-y-2">

              <PriorityItem
                label="Policy files waiting"
                value={stats.pending}
              />

              <PriorityItem
                label="Dealer approvals pending"
                value={stats.pendingDealers}
              />

              <PriorityItem
                label="Completed reviews"
                value={completedReviews}
              />

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

/* ================= STAT CARD ================= */

const StatCard = ({
  label,
  value,
  icon,
  color,
}) => {

  const colors = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:border-slate-300 transition">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500 font-semibold">
            {label}
          </p>

          <p className="text-2xl font-bold text-slate-900 mt-2">
            {value}
          </p>
        </div>

        <div
          className={`p-2.5 rounded-lg ${colors[color]}`}
        >
          {icon}
        </div>

      </div>
    </div>
  );
};

/* ================= APPLICATION ROW ================= */

const ApplicationRow = ({
  app,
  executives,
  teamLeaders,
  isLoading,
  onViewDetails,
  onAssignExecutive,
}) => {

  const statusColors = {
    pending:
      "bg-amber-100 text-amber-700",
    approved:
      "bg-emerald-100 text-emerald-700",
    rejected:
      "bg-red-100 text-red-700",
  };

  const status = app.status || "pending";

  return (
    <div className="p-5 hover:bg-slate-50 transition">

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">

        <div className="flex-1">

          <div className="flex items-center gap-2.5 mb-2">

            <Car className="h-5 w-5 text-slate-400" />

            <h4 className="font-semibold text-slate-900">
              {app.carNo || "Unknown Vehicle"}
            </h4>

            <span
              className={`px-2 py-1 rounded-full text-[11px] font-semibold ${
                statusColors[status]
              }`}
            >
              {status}
            </span>

          </div>

          <div className="flex flex-wrap gap-4 text-sm text-slate-600">

            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {app.user?.fullName ||
                "Dealer not available"}
            </span>

            <span className="flex items-center gap-1">
              <Activity className="h-4 w-4" />
              Type: {app.tp || "N/A"}
            </span>

            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {app.createdAt
                ? new Date(
                    app.createdAt
                  ).toLocaleDateString()
                : "N/A"}
            </span>

          </div>

          {app.otherDetails && (
            <p className="mt-2 text-sm text-slate-500 line-clamp-2">
              {app.otherDetails}
            </p>
          )}

        </div>

        <div className="flex flex-col sm:flex-row gap-2">

          <select
            value={app.teamLeader?._id || ""}
            onChange={(e) => {
              if (e.target.value) {
                onAssignExecutive(
                  app._id,
                  e.target.value,
                  "teamLeader"
                );
              }
            }}
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-300"
          >
            <option value="">
              Assign TL
            </option>

            {teamLeaders?.map((tl) => (
              <option
                key={tl._id}
                value={tl._id}
              >
                {tl.Name}
              </option>
            ))}
          </select>

          <select
            value={app.executive?._id || ""}
            onChange={(e) => {
              if (e.target.value) {
                onAssignExecutive(
                  app._id,
                  e.target.value,
                  "executive"
                );
              }
            }}
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-300"
          >
            <option value="">
              Assign Executive
            </option>

            {executives?.map((executive) => (
              <option
                key={executive._id}
                value={executive._id}
              >
                {executive.Name}
              </option>
            ))}
          </select>

          <button
            onClick={() =>
              onViewDetails(app._id)
            }
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition disabled:opacity-50"
          >
            <Eye className="h-4 w-4" />

            {isLoading
              ? "Loading..."
              : "View Details"}
          </button>

        </div>

      </div>
    </div>
  );
};

/* ================= DEALER CARD ================= */

const DealerCard = ({
  dealer,
  onApprove,
  onDelete,
}) => (

  <div className="p-4 hover:bg-slate-50 transition">

    <div className="flex items-start justify-between">

      <div className="flex-1">

        <div className="flex items-center gap-2 mb-1">

          <Building2 className="h-4 w-4 text-slate-400" />

          <h4 className="font-medium text-slate-900">
            {dealer.fullName || "Dealer"}
          </h4>

        </div>

        <p className="flex items-center gap-1 text-sm text-slate-600">
          <Mail className="h-3 w-3" />
          {dealer.emailId ||
            "Email not available"}
        </p>

      </div>

      <span className="px-2 py-1 bg-amber-50 text-amber-700 border border-amber-100 rounded-full text-[11px] font-semibold">
        Pending
      </span>

    </div>

    <div className="flex gap-2 mt-3">

      <button
        onClick={() =>
          onApprove(dealer._id)
        }
        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition"
      >
        <UserCheck className="h-4 w-4" />
        Approve
      </button>

      <button
        onClick={() =>
          onDelete(dealer._id)
        }
        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
      >
        <Trash2 className="h-4 w-4" />
        Delete
      </button>

    </div>
  </div>
);

/* ================= PRIORITY ================= */

const PriorityItem = ({
  label,
  value,
}) => (
  <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg">

    <span className="text-sm text-slate-700">
      {label}
    </span>

    <span className="font-semibold text-slate-900">
      {value}
    </span>

  </div>
);

/* ================= EMPTY ================= */

const EmptyState = ({
  title,
  subtitle,
  compact = false,
}) => (
  <div
    className={`text-center ${
      compact ? "py-8" : "py-12"
    }`}
  >
    <AlertCircle className="h-12 w-12 text-slate-400 mx-auto mb-3" />

    <p className="text-slate-900 font-medium">
      {title}
    </p>

    <p className="text-sm text-slate-500 mt-1">
      {subtitle}
    </p>
  </div>
);

export default AdminHome;