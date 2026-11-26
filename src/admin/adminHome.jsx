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
import { toast } from "react-hot-toast";
import ApplicationDetail from "./applicationDetail";

const API_BASE =
  import.meta.env.VITE_API_URL ||
  "https://insurance-backend-eufn.onrender.com";

const readApiResponse = async (response) => {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const responseText = await response.text();
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        "The assignment API route was not found. The backend must provide PUT /api/application/assign-teamleader/:applicationId."
      );
    }

    throw new Error(
      `The server returned HTTP ${response.status}${responseText ? `: ${responseText.slice(0, 160)}` : "."}`
    );
  }

  if (responseText) {
    throw new Error("The server returned an unexpected non-JSON response.");
  }

  return {};
};

const normalizeApplicationStatus = (status) =>
  String(status || "pending").trim().toLowerCase();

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
      const assigneeLabel = role === "teamLeader" ? "team leader" : "executive";

      if (!applicationId || !executiveId) {
        throw new Error(`Select a ${assigneeLabel} before assigning.`);
      }

      const token =
        localStorage.getItem("adminToken") ||
        localStorage.getItem("token");

      const endpoint =
        role === "teamLeader"
          ? `${API_BASE}/api/application/assign-teamleader/${applicationId}`
          : `${API_BASE}/api/application/assign-executive/${applicationId}`;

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

      const data = await readApiResponse(res);

      if (!res.ok) {
        throw new Error(data?.message || `Failed to assign ${assigneeLabel}.`);
      }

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
                          Name:
                            teamLeaders.find((leader) => leader._id === executiveId)
                              ?.Name ||
                            teamLeaders.find((leader) => leader._id === executiveId)
                              ?.name,
                        },
                    }
                  : {
                      executive:
                        data?.data?.executive ||
                        data.executive || {
                          _id: executiveId,
                          Name:
                            executives.find((item) => item._id === executiveId)
                              ?.Name ||
                            executives.find((item) => item._id === executiveId)
                              ?.name,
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
      toast.success(`${assigneeLabel} assigned successfully.`);
    } catch (err) {
      console.error("Assignment error:", err);
      toast.error(err.message || "Assignment failed.");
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
      (app) => normalizeApplicationStatus(app.status) === "pending"
    ).length;

    const approved = applications.filter(
      (app) => normalizeApplicationStatus(app.status) === "approved"
    ).length;

    const rejected = applications.filter(
      (app) => normalizeApplicationStatus(app.status) === "rejected"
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

  const pendingApplications = useMemo(
    () =>
      [...applications]
        .filter(
          (app) => normalizeApplicationStatus(app.status) === "pending"
        )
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
    <div className="mx-auto min-h-screen max-w-[1600px] bg-slate-50/80 p-4 sm:p-6 lg:p-8">

      {/* ================= ASSIGN MODAL ================= */}
      {assignModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-sm">
          <div className="mx-4 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">

            <div className="text-center">

              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50">
                <UserCog className="h-5 w-5 text-blue-600" />
              </div>

              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                Assign {assignModal.role === "teamLeader" ? "Team Leader" : "Executive"}
              </h3>

              <p className="mb-6 text-sm leading-6 text-slate-500">
                Are you sure you want to assign this{" "}
                {assignModal.role === "teamLeader" ? "team leader" : "executive"} to
                the application?
              </p>

              <div className="flex gap-3">

                <button
                  onClick={confirmAssignExecutive}
                  disabled={assignLoading}
                  className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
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
                  className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= HEADER ================= */}
      <div className="mb-8">

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
              Overview
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Admin Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              A clear overview of policies, dealers, and review activity.
            </p>
          </div>

          <button
            onClick={() => {
              fetchApplications();
              fetchDealers();
              fetchExecutives();
              fetchTeamLeaders();
            }}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:shadow"
          >
            Refresh
          </button>

        </div>

        {/* ================= STATS ================= */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:gap-5 lg:grid-cols-4">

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
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

          <h3 className="mb-4 text-sm font-semibold text-slate-800">
            Leads by Status
          </h3>

          <div className="flex flex-wrap gap-2">

            <span className="rounded-full border border-amber-100 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
              Pending: {stats.pending}
            </span>

            <span className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700">
              Processing:{" "}
              {Math.max(
                0,
                stats.total -
                  stats.pending -
                  stats.approved -
                  stats.rejected
              )}
            </span>

            <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              Success: {stats.approved}
            </span>

            <span className="rounded-full border border-red-100 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
              Lost: {stats.rejected}
            </span>

          </div>
        </div>

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 gap-5 xl:gap-6 lg:grid-cols-3">

        {/* ================= APPLICATIONS ================= */}
        <div className="lg:col-span-2">

          <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-5">

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-blue-50 p-2.5">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Queue
                  </p>

                  <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                    Pending Policies
                  </h2>
                </div>

                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                  {stats.pending} waiting
                </span>

              </div>

              <Link
                to="/admin/pending-applications"
                className="flex shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 hover:shadow"
              >
                Review Queue
                <ArrowUpRight className="h-4 w-4" />
              </Link>

            </div>

            <div className="max-h-[600px] divide-y divide-slate-100 overflow-y-auto overflow-x-hidden">

              {loading ? (
                <div className="p-10 text-center">

                  <div className="inline-block animate-spin rounded-full h-7 w-7 border-b-2 border-slate-700" />

                  <p className="mt-3 text-sm text-slate-500">
                    Loading applications...
                  </p>

                </div>
              ) : pendingApplications.length > 0 ? (

                pendingApplications.map((app) => (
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
                  title="No pending policies"
                  subtitle="New policies waiting for review will appear here."
                />

              )}

            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-5">

          {/* Dealer Approval */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 px-5 py-5">

              <div className="flex items-center gap-3 mb-2">

                <div className="rounded-xl bg-purple-50 p-2.5">
                  <ShieldCheck className="h-5 w-5 text-purple-600" />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Control
                  </p>

                  <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                    Approval Desk
                  </h2>
                </div>

              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    Pending
                  </p>

                  <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {stats.pendingDealers}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    Approved
                  </p>

                  <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {stats.approvedDealers}
                  </p>
                </div>

              </div>
            </div>

            <div className="max-h-[400px] divide-y divide-slate-100 overflow-y-auto">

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

            <div className="border-t border-slate-200 px-5 py-4">

              <Link
                to="/admin/dealer-management"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Manage All Dealers
                <ChevronRight className="h-4 w-4" />
              </Link>

            </div>

          </div>

          {/* Admin Priorities */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-center gap-3 mb-4">

              <div className="rounded-xl bg-blue-50 p-2.5">
                <Activity className="h-5 w-5 text-blue-600" />
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Summary
                </p>

                <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                  Admin Priorities
                </h3>
              </div>

            </div>

            <div className="space-y-3">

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
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-6">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            {label}
          </p>

          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        <div
          className={`rounded-xl p-3 ${colors[color]}`}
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
  const status = normalizeApplicationStatus(app.status);

  return (
    <article className="min-w-0 p-4 transition-colors hover:bg-blue-50/30 sm:p-5">
      <div className="space-y-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="mt-0.5 shrink-0 rounded-xl bg-blue-50 p-2.5">
            <Car className="h-5 w-5 text-blue-600" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h4 className="break-words font-semibold text-slate-900">
                {app.carNo || "Unknown Vehicle"}
              </h4>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold capitalize text-amber-800 ring-1 ring-inset ring-amber-200">
                {status}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-2 text-sm text-slate-600 sm:grid-cols-2 xl:grid-cols-3">
              <span className="flex min-w-0 items-center gap-2">
                <Users className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="truncate">
                  {app.user?.fullName || "Dealer not available"}
                </span>
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <Activity className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="truncate">Type: {app.tp || "N/A"}</span>
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
                {app.createdAt
                  ? new Date(app.createdAt).toLocaleDateString()
                  : "Date unavailable"}
              </span>
            </div>

            {app.otherDetails && (
              <p className="mt-3 break-words text-sm leading-5 text-slate-500 line-clamp-2">
                {app.otherDetails}
              </p>
            )}
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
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
            aria-label={`Assign team leader for ${app.carNo || "this policy"}`}
            className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm transition focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            <option value="">
              Assign TL
            </option>

            {teamLeaders?.map((tl) => (
              <option
                key={tl._id}
                value={tl._id}
              >
                {tl.Name || tl.name || "Team Leader"}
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
            aria-label={`Assign executive for ${app.carNo || "this policy"}`}
            className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm transition focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            <option value="">
              Assign Executive
            </option>

            {executives?.map((executive) => (
              <option
                key={executive._id}
                value={executive._id}
              >
                {executive.Name || executive.name || "Executive"}
              </option>
            ))}
          </select>

          <button
            onClick={() =>
              onViewDetails(app._id)
            }
            disabled={isLoading}
            className="flex min-w-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 hover:shadow disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Eye className="h-4 w-4" />

            {isLoading
              ? "Loading..."
              : "View Details"}
          </button>

        </div>
      </div>
    </article>
  );
};

/* ================= DEALER CARD ================= */

const DealerCard = ({
  dealer,
  onApprove,
  onDelete,
}) => (

  <div className="p-5 transition-colors hover:bg-slate-50">

    <div className="flex items-start justify-between gap-3">

      <div className="min-w-0 flex-1">

        <div className="mb-2 flex items-center gap-2">

          <span className="rounded-lg bg-purple-50 p-2">
            <Building2 className="h-4 w-4 text-purple-600" />
          </span>

          <h4 className="truncate font-semibold text-slate-900">
            {dealer.fullName || "Dealer"}
          </h4>

        </div>

        <p className="flex items-center gap-2 truncate text-sm text-slate-600">
          <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          {dealer.emailId ||
            "Email not available"}
        </p>

      </div>

      <span className="shrink-0 rounded-full border border-amber-100 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
        Pending
      </span>

    </div>

    <div className="mt-4 flex gap-2">

      <button
        onClick={() =>
          onApprove(dealer._id)
        }
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
      >
        <UserCheck className="h-4 w-4" />
        Approve
      </button>

      <button
        onClick={() =>
          onDelete(dealer._id)
        }
        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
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
  <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-blue-50/40">

    <span className="text-sm text-slate-700">
      {label}
    </span>

    <span className="inline-flex min-w-9 items-center justify-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-sm font-semibold text-slate-900">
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
    className={`mx-4 my-4 rounded-2xl bg-slate-50 px-5 text-center ${
      compact ? "py-8" : "py-12 sm:py-16"
    }`}
  >
    <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
      <AlertCircle className="h-6 w-6 text-slate-400" />
    </span>

    <p className="font-semibold text-slate-900">
      {title}
    </p>

    <p className="mt-1 text-sm leading-6 text-slate-500">
      {subtitle}
    </p>
  </div>
);

export default AdminHome;