import { useEffect, useMemo, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import PreLoader from "../components/PreLoader";
import {
  ArrowLeft,
  FileText,
  Download,
  Calendar,
  Car,
  Shield,
  Image as ImageIcon,
  User,
  Info,
  Hash,
  Clock,
  CheckCircle2,
  XCircle,
  UploadCloud,
  Pencil,
  Save,
  MessageCircle,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";

const BASE_URL = "https://insurance-backend-eufn.onrender.com";

/* =========================================================
   HELPERS
========================================================= */

const getFullImageUrl = (path) => {
  if (!path) return "";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${BASE_URL}/${cleanPath}`;
};

const isImageFile = (path = "") =>
  /\.(jpg|jpeg|png|webp|gif)$/i.test(path);

const isPdfFile = (path = "") => /\.pdf$/i.test(path);

const getDocumentFileName = (path) => {
  const url = new URL(getFullImageUrl(path));
  const filename =
    url.searchParams.get("filename") ||
    url.pathname.split("/").pop();

  return filename || "document";
};

const formatDate = (dateString) => {
  if (!dateString) return "N/A";

  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getDateId = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  const options = {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  };

  const formatter = new Intl.DateTimeFormat("en-GB", options);
  const parts = formatter.formatToParts(date);

  const obj = {};
  parts.forEach(({ type, value }) => {
    obj[type] = value;
  });

  return `${obj.year}${obj.month}${obj.day}${obj.hour}${obj.minute}${obj.second}`;
};

/* =========================================================
   LIGHTBOX
========================================================= */

const Lightbox = ({ images, initialIndex, onClose }) => {
  const [current, setCurrent] = useState(initialIndex);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }

      if (e.key === "ArrowRight") {
        setCurrent((prev) => (prev + 1) % images.length);
      }

      if (e.key === "ArrowLeft") {
        setCurrent(
          (prev) => (prev - 1 + images.length) % images.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [images.length, onClose]);

  const prev = () => {
    setCurrent(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <X size={20} />
      </button>

      <div
        className="relative flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={getFullImageUrl(images[current])}
          alt={`Document ${current + 1}`}
          className="max-h-[85vh] max-w-[90vw] object-contain"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute -left-14 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={next}
              className="absolute -right-14 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
        <p className="mb-2 text-xs text-white/70">
          {images[current]?.split("/")?.pop()}
        </p>

        {images.length > 1 && (
          <div className="flex justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                className={`h-2 rounded-full ${
                  current === i
                    ? "w-6 bg-white"
                    : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const DetailBox = ({ label, value, icon }) => (
  <div className="border-b border-slate-100 py-3">
    <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500">
      {icon}
      {label}
    </div>

    <p className="break-all text-sm font-semibold text-slate-800">
      {value || "N/A"}
    </p>
  </div>
);

const StatRow = ({ label, count = 0 }) => (
  <div className="flex items-center justify-between border-b border-slate-100 py-3 last:border-0">
    <span className="text-sm text-slate-600">{label}</span>

    <span
      className={`text-sm font-bold ${
        count > 0 ? "text-blue-700" : "text-slate-400"
      }`}
    >
      {count}
    </span>
  </div>
);

/* =========================================================
   DOCUMENT CATEGORY
========================================================= */

const DocCategory = ({
  title,
  files = [],
  showBadge = false,
  badge = "",
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [downloadingFile, setDownloadingFile] = useState("");

  const imageFiles = useMemo(
    () => files.filter((f) => isImageFile(f)),
    [files]
  );

  const otherFiles = useMemo(
    () => files.filter((f) => !isImageFile(f)),
    [files]
  );

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const downloadFile = async (path) => {
    setDownloadingFile(path);

    try {
      const response = await fetch(getFullImageUrl(path));
      if (!response.ok) {
        throw new Error(`Download failed (HTTP ${response.status})`);
      }

      const fileBlob = await response.blob();
      const contentType =
        response.headers.get("content-type") || fileBlob.type || "";
      const fileHeader = await fileBlob.slice(0, 1024).text();
      const isPdf =
        isPdfFile(path) ||
        contentType.toLowerCase().includes("application/pdf") ||
        fileHeader.includes("%PDF-");
      const originalName = getDocumentFileName(path);
      const baseName = originalName.replace(/\.[^.]+$/, "") || "document";
      const downloadName = isPdf
        ? `${baseName}.pdf`
        : originalName;
      const downloadBlob = isPdf
        ? new Blob([fileBlob], { type: "application/pdf" })
        : fileBlob;
      const objectUrl = URL.createObjectURL(downloadBlob);
      const link = document.createElement("a");

      link.href = objectUrl;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (error) {
      console.error("Failed to download application document:", error);
      toast.error(error.message || "Failed to download document");
    } finally {
      setDownloadingFile("");
    }
  };

  if (!files?.length) {
    return (
      <div className="flex items-center gap-3 border border-dashed border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-400">
        <FileText size={16} />
        <span>{title} — Not Uploaded</span>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden border border-slate-200 bg-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold uppercase tracking-wide text-slate-700">
              {title}
            </h4>

            {showBadge && badge && (
              <span className="rounded bg-blue-100 px-2 py-1 text-[11px] font-semibold text-blue-700">
                {badge}
              </span>
            )}
          </div>

          <span className="text-xs text-slate-400">
            {files.length} File{files.length > 1 ? "s" : ""}
          </span>
        </div>

        {/* Images */}
        {imageFiles.length > 0 && (
          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 md:grid-cols-4">
            {imageFiles.map((path, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="group relative aspect-square overflow-hidden border border-slate-200"
              >
                <img
                  src={getFullImageUrl(path)}
                  alt={`${title}-${index}`}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/40">
                  <ZoomIn
                    size={22}
                    className="text-white opacity-0 group-hover:opacity-100"
                  />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Other Files */}
        {otherFiles.length > 0 && (
          <div className="border-t border-slate-200">
            {otherFiles.map((path, index) => {
              const fileName = getDocumentFileName(path);

              return (
                <div
                  key={index}
                  className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-0"
                >
                  <div className="flex h-9 w-9 items-center justify-center bg-red-50 text-red-500">
                    <FileText size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-700">
                      {fileName}
                    </p>

                    <p className="text-xs text-slate-400">
                      {isPdfFile(path)
                        ? "PDF Document"
                        : "Document"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => downloadFile(path)}
                    disabled={downloadingFile === path}
                    aria-label={`Download ${fileName}`}
                    className="flex shrink-0 items-center gap-2 whitespace-nowrap border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 disabled:cursor-wait disabled:opacity-60"
                  >
                    <Download size={14} />
                    {downloadingFile === path
                      ? "Downloading..."
                      : isPdfFile(path)
                      ? "Download PDF"
                      : "Download"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {lightboxOpen && (
        <Lightbox
          images={imageFiles}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
};

/* =========================================================
   CONFIRM POPUP
========================================================= */

const ConfirmPopup = ({
  pendingStatus,
  rejectReason,
  loading,
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md bg-white p-6 shadow-xl">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center ${
              pendingStatus === "approved"
                ? "bg-green-100 text-green-600"
                : "bg-red-100 text-red-600"
            }`}
          >
            {pendingStatus === "approved" ? (
              <CheckCircle2 size={23} />
            ) : (
              <AlertTriangle size={23} />
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold capitalize text-slate-900">
              Confirm {pendingStatus}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Are you sure you want to{" "}
              <span className="font-bold">{pendingStatus}</span>{" "}
              this application?
            </p>
          </div>
        </div>

        {pendingStatus === "rejected" && rejectReason && (
          <div className="mt-5 border border-red-200 bg-red-50 p-4">
            <p className="text-xs font-bold uppercase text-red-700">
              Rejection Reason
            </p>

            <p className="mt-2 text-sm text-red-600">
              {rejectReason}
            </p>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 px-4 py-3 text-sm font-bold text-white disabled:opacity-60 ${
              pendingStatus === "approved"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {loading
              ? "Processing..."
              : `Yes, ${pendingStatus}`}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const ApplicationDetail = ({ application, onBack }) => {
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [currentApplication, setCurrentApplication] = useState(
    application || location.state?.application || null
  );
  const [isLoadingApplication, setIsLoadingApplication] = useState(
    !application && Boolean(params?.id)
  );

  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [isEditingApplication, setIsEditingApplication] = useState(false);
  const [isLoadingApplicationForEdit, setIsLoadingApplicationForEdit] =
    useState(false);
  const [applicationDraft, setApplicationDraft] = useState({
    carNo: "",
    tp: "",
    otherDetails: "",
  });
  const [actionLoading, setActionLoading] = useState("");
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [pendingStatus, setPendingStatus] = useState("");

  useEffect(() => {
    if (application) {
      setCurrentApplication(application);
      setIsLoadingApplication(false);
      return;
    }

    if (!params?.id) {
      setCurrentApplication(location.state?.application || null);
      setIsLoadingApplication(false);
      return;
    }

    let isActive = true;
    setIsLoadingApplication(true);

    const fetchApplication = async () => {
      try {
        const token =
          localStorage.getItem("adminToken") ||
          localStorage.getItem("token");

        if (!token) {
          throw new Error("Token not found. Please login again.");
        }

        const res = await fetch(
          `${BASE_URL}/api/application/${params.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load application details");
        }

        const fetchedApplication =
          data?.data?.application ||
          data?.data ||
          data?.application ||
          data;

        if (
          !fetchedApplication ||
          typeof fetchedApplication !== "object" ||
          Array.isArray(fetchedApplication) ||
          !fetchedApplication._id
        ) {
          if (isActive) {
            setCurrentApplication(null);
          }
          return;
        }

        if (isActive) {
          setCurrentApplication(fetchedApplication);
        }
      } catch (error) {
        console.error("Failed to fetch application by id:", error);
        if (isActive) {
          toast.error(error.message || "Failed to load application details");
          if (!location.state?.application) {
            setCurrentApplication(null);
          }
        }
      } finally {
        if (isActive) {
          setIsLoadingApplication(false);
        }
      }
    };

    fetchApplication();

    return () => {
      isActive = false;
    };
  }, [application, location.state?.application, params?.id]);

  /* ======================================================
     DOCUMENT HELPERS
  ====================================================== */

  const getOldDocuments = (field) => {
    const oldDocs = currentApplication?.[field] || [];

    const newUploadedUrls = (
      currentApplication?.newDocuments?.[field] || []
    ).flatMap((doc) => doc.urls || []);

    return oldDocs.filter(
      (url) => !newUploadedUrls.includes(url)
    );
  };

  const getNewDocuments = (field) => {
    return (
      currentApplication?.newDocuments?.[field] || []
    ).flatMap((doc) => doc.urls || []);
  };

  /* ======================================================
     TOKEN
  ====================================================== */

  const token =
    localStorage.getItem("adminToken") ||
    localStorage.getItem("executiveToken") ||
    localStorage.getItem("token");

  /* ======================================================
     NO DATA
  ====================================================== */

  if (isLoadingApplication) {
    return <PreLoader />;
  }

  if (!currentApplication) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-lg font-semibold text-slate-500">
        No Record Found
      </div>
    );
  }

  if (actionLoading === "policy") {
    return <PreLoader />;
  }

  /* ======================================================
     API UPDATE
  ====================================================== */

  const updateApplication = async (
    formData,
    successMessage,
    loadingKey,
    localUpdates = {}
  ) => {
    if (!token) {
      toast.error("Token not found. Please login again.");
      return false;
    }

    try {
      setActionLoading(loadingKey);

      const res = await fetch(
        `${BASE_URL}/api/application/update/${currentApplication._id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(
          data.message || "Something went wrong"
        );
        return false;
      }

      const updatedApplication = data.data || {};

      setCurrentApplication((prev) => ({
        ...prev,
        ...localUpdates,
        ...updatedApplication,
        user:
          typeof updatedApplication.user === "object"
            ? updatedApplication.user
            : prev.user,
        executive:
          typeof updatedApplication.executive === "object"
            ? updatedApplication.executive
            : prev.executive,
      }));

      toast.success(successMessage);
      setSelectedPolicy(null);
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Failed to update application");
      return false;
    } finally {
      setActionLoading("");
    }
  };

  const handleEditApplication = async () => {
    if (!currentApplication?._id) {
      toast.error("Application ID is missing");
      return;
    }

    if (!token) {
      toast.error("Token not found. Please login again.");
      return;
    }

    setIsLoadingApplicationForEdit(true);

    try {
      const res = await fetch(
        `${BASE_URL}/api/application/${currentApplication._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to load application details");
      }

      const latestApplication =
        data.data || data.application || data;

      if (
        !latestApplication ||
        typeof latestApplication !== "object" ||
        !latestApplication._id
      ) {
        throw new Error("Application details could not be loaded");
      }

      setCurrentApplication((prev) => ({
        ...prev,
        ...latestApplication,
        user:
          typeof latestApplication.user === "object"
            ? latestApplication.user
            : prev.user,
        executive:
          typeof latestApplication.executive === "object"
            ? latestApplication.executive
            : prev.executive,
      }));
      setApplicationDraft({
        carNo: latestApplication.carNo || "",
        tp: latestApplication.tp || "",
        otherDetails: latestApplication.otherDetails || "",
      });
      setIsEditingApplication(true);
    } catch (error) {
      console.error("Failed to load application for editing:", error);
      toast.error(error.message || "Failed to load application details");
    } finally {
      setIsLoadingApplicationForEdit(false);
    }
  };

  const handleApplicationSave = async () => {
    const carNo = applicationDraft.carNo.trim();
    const tp = applicationDraft.tp.trim();

    if (!carNo) {
      toast.error("Vehicle number is required");
      return;
    }

    if (!tp) {
      toast.error("Please select a policy type");
      return;
    }

    const updates = {
      carNo,
      tp,
      otherDetails: applicationDraft.otherDetails.trim(),
    };
    const formData = new FormData();
    Object.entries(updates).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const saved = await updateApplication(
      formData,
      "Application updated successfully",
      "application",
      updates
    );

    if (saved) {
      setIsEditingApplication(false);
    }
  };

  /* ======================================================
     STATUS UPDATE
  ====================================================== */

  const handleStatusUpdate = async (status) => {
    try {
      setActionLoading(status);

      const formData = new FormData();
      formData.append("status", status);

      if (status === "rejected") {
        formData.append(
          "rejectionReason",
          rejectReason.trim()
        );
      }

      const res = await fetch(
        `${BASE_URL}/api/application/update/${currentApplication._id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to update"
        );
      }

      setCurrentApplication((prev) => ({
        ...prev,
        ...data.data,
        status,
        rejectionReason:
          status === "rejected" ? rejectReason : "",
      }));

      toast.success(
        `Application ${status} successfully`
      );

      setShowConfirmPopup(false);
      setShowRejectBox(false);
      setRejectReason("");
      setPendingStatus("");
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    } finally {
      setActionLoading("");
    }
  };

  /* ======================================================
     POLICY UPLOAD
  ====================================================== */

  const handlePolicyUpload = async () => {
    if (!selectedPolicy) {
      toast.error("Please select policy document");
      return;
    }

    const formData = new FormData();

    formData.append(
      "adminPolicyDocument",
      selectedPolicy
    );

    if (currentApplication.status === "rejected") {
      formData.append("uploadedAfterReject", true);
    }

    await updateApplication(
      formData,
      "Policy uploaded successfully",
      "upload"
    );
  };

  /* ======================================================
     WHATSAPP SHARE
  ====================================================== */

  const handleShareWhatsApp = () => {
    const appNumber =
      currentApplication.applicationId ||
      getDateId(currentApplication.createdAt);

    const carNo = currentApplication.carNo || "N/A";

    const dealerName =
      currentApplication.user?.fullName || "N/A";

    const policyDocumentUrl =
      currentApplication.adminPolicyDocument
        ? getFullImageUrl(
            currentApplication.adminPolicyDocument
          )
        : "Not Uploaded";

    const message = `
📄 Insurance Policy Details

━━━━━━━━━━━━━━━━━━━━

📋 Application ID: ${appNumber}

🚗 Vehicle Number: ${carNo}

👤 Dealer Name: ${dealerName}

📎 Policy Document: ${policyDocumentUrl}

━━━━━━━━━━━━━━━━━━━━

✅ Policy Generated By:

Griva Insurance Solution

📅 Date:
${new Date().toLocaleDateString()}

🔗 View Policy:
${policyDocumentUrl}

Thank you for choosing Griva Insurance 🛡️
`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  /* ======================================================
     TOTAL DOCUMENTS
  ====================================================== */

  const totalDocuments =
    (currentApplication.rcBookImages?.length || 0) +
    (currentApplication.aadharCardImages?.length || 0) +
    (currentApplication.panCardImages?.length || 0) +
    (currentApplication.oldPolicyImages?.length || 0) +
    (currentApplication.otherImages?.length || 0) +
    (currentApplication.adminPolicyDocument ? 1 : 0);

  /* ======================================================
     RENDER
  ====================================================== */

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl">

        {/* BACK */}
        <button
          onClick={() =>
            onBack ? onBack() : navigate(-1)
          }
          className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* HEADER */}
        <div className="border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-5 md:px-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center bg-blue-50 text-blue-700">
                  <Car size={28} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Vehicle Number
                  </p>

                  <h1 className="mt-1 text-2xl font-bold text-slate-900">
                    {currentApplication.carNo || "N/A"}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="border border-slate-200 px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase text-slate-400">
                    Policy Type
                  </p>

                  <p className="mt-1 text-sm font-bold capitalize text-slate-800">
                    {currentApplication.tp === "full"
                      ? "Comprehensive"
                      : currentApplication.tp || "N/A"}
                  </p>
                </div>

                <div
                  className={`border px-4 py-3 ${
                    currentApplication.status === "approved"
                      ? "border-green-200 bg-green-50"
                      : currentApplication.status === "rejected"
                      ? "border-red-200 bg-red-50"
                      : "border-yellow-200 bg-yellow-50"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase text-slate-400">
                    Status
                  </p>

                  <p className="mt-1 text-sm font-bold capitalize text-slate-800">
                    {currentApplication.status || "pending"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="grid gap-6 p-5 lg:grid-cols-[1.7fr_0.8fr]">

            {/* =================================================
                LEFT
            ================================================= */}

            <div className="space-y-6">

              {/* BASIC INFO */}
              <div className="border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Info size={19} className="text-blue-700" />

                    <div>
                      <h2 className="font-bold text-slate-900">
                        Basic Information
                      </h2>

                      <p className="text-xs text-slate-500">
                        Application details
                      </p>
                    </div>
                  </div>

                  {isEditingApplication ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingApplication(false)}
                        disabled={actionLoading === "application"}
                        className="inline-flex items-center gap-2 border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                      >
                        <X size={16} />
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleApplicationSave}
                        disabled={actionLoading === "application"}
                        className="inline-flex items-center gap-2 bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Save size={16} />
                        {actionLoading === "application" ? "Saving..." : "Save"}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleEditApplication}
                      disabled={isLoadingApplicationForEdit}
                      className="inline-flex items-center gap-2 border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 disabled:cursor-wait disabled:opacity-60"
                    >
                      {isLoadingApplicationForEdit ? (
                        "Loading..."
                      ) : (
                        <>
                          <Pencil size={16} />
                          Edit Application
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="grid gap-x-6 px-5 py-2 md:grid-cols-2">
                  {isEditingApplication && (
                    <>
                      <div className="border-b border-slate-100 py-3">
                        <label
                          htmlFor="application-car-number"
                          className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500"
                        >
                          Vehicle Number
                        </label>
                        <input
                          id="application-car-number"
                          type="text"
                          value={applicationDraft.carNo}
                          onChange={(event) =>
                            setApplicationDraft((prev) => ({
                              ...prev,
                              carNo: event.target.value,
                            }))
                          }
                          autoComplete="off"
                          className="w-full border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div className="border-b border-slate-100 py-3">
                        <label
                          htmlFor="application-policy-type"
                          className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500"
                        >
                          Policy Type
                        </label>
                        <select
                          id="application-policy-type"
                          value={applicationDraft.tp}
                          onChange={(event) =>
                            setApplicationDraft((prev) => ({
                              ...prev,
                              tp: event.target.value,
                            }))
                          }
                          className="w-full border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                          <option value="">Select policy type</option>
                          {applicationDraft.tp &&
                            !["full", "third_party"].includes(
                              applicationDraft.tp
                            ) && (
                              <option value={applicationDraft.tp}>
                                {applicationDraft.tp}
                              </option>
                            )}
                          <option value="third_party">Third Party</option>
                          <option value="full">Comprehensive</option>
                        </select>
                      </div>
                    </>
                  )}

                  <DetailBox
                    label="Application ID"
                    value={getDateId(
                      currentApplication.createdAt
                    )}
                    icon={<Hash size={14} />}
                  />

                  <DetailBox
                    label="Dealer Agency"
                    value={
                      currentApplication.user?.fullName
                    }
                    icon={<User size={14} />}
                  />

                  <DetailBox
                    label="Created"
                    value={formatDate(
                      currentApplication.createdAt
                    )}
                    icon={<Calendar size={14} />}
                  />

                  <DetailBox
                    label="Updated"
                    value={formatDate(
                      currentApplication.updatedAt
                    )}
                    icon={<Clock size={14} />}
                  />

                  <DetailBox
                    label="Team Leader"
                    value={
                      currentApplication.teamLeader?.Name ||
                      currentApplication.teamLeader?.name ||
                      currentApplication.teamLeader?.fullName ||
                      "Not Assigned"
                    }
                    icon={<User size={14} />}
                  />

                  <DetailBox
                    label="Executive"
                    value={
                      currentApplication.executive?.Name ||
                      currentApplication.executive?.name ||
                      currentApplication.executive?.fullName ||
                      "Not Assigned"
                    }
                    icon={<User size={14} />}
                  />

                  {isEditingApplication ? (
                    <div className="border-b border-slate-100 py-3 md:col-span-2">
                      <label
                        htmlFor="application-other-details"
                        className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500"
                      >
                        Details
                      </label>
                      <textarea
                        id="application-other-details"
                        rows={4}
                        value={applicationDraft.otherDetails}
                        onChange={(event) =>
                          setApplicationDraft((prev) => ({
                            ...prev,
                            otherDetails: event.target.value,
                          }))
                        }
                        className="w-full resize-y border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  ) : (
                    <DetailBox
                      label="Details"
                      value={
                        currentApplication.otherDetails ||
                        "No details"
                      }
                      icon={<FileText size={14} />}
                    />
                  )}
                </div>

                {currentApplication.status === "rejected" &&
                  currentApplication.rejectionReason && (
                    <div className="mx-5 mb-5 border border-red-200 bg-red-50 p-4">
                      <div className="flex items-start gap-3">
                        <XCircle
                          size={20}
                          className="mt-0.5 text-red-600"
                        />

                        <div>
                          <h4 className="text-sm font-bold text-red-700">
                            Rejection Reason
                          </h4>

                          <p className="mt-1 text-sm text-red-600">
                            {
                              currentApplication.rejectionReason
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
              </div>

              {/* DOCUMENTS */}
              <div className="border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <ImageIcon
                      size={19}
                      className="text-blue-700"
                    />

                    <div>
                      <h2 className="font-bold text-slate-900">
                        Documents
                      </h2>

                      <p className="text-xs text-slate-500">
                        Click image to preview
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 p-5">

                  {/* RC BOOK */}
                  {getOldDocuments("rcBookImages").length > 0 && (
                    <DocCategory
                      title="RC Book (Old)"
                      files={getOldDocuments("rcBookImages")}
                      showBadge
                      badge="Original"
                    />
                  )}

                  {getNewDocuments("rcBookImages").length > 0 && (
                    <DocCategory
                      title="RC Book (Re-uploaded)"
                      files={getNewDocuments("rcBookImages")}
                      showBadge
                      badge="Updated"
                    />
                  )}

                  {getOldDocuments("rcBookImages").length === 0 &&
                    getNewDocuments("rcBookImages").length === 0 && (
                      <DocCategory
                        title="RC Book"
                        files={[]}
                      />
                    )}

                  {/* AADHAR */}
                  {getOldDocuments("aadharCardImages").length > 0 && (
                    <DocCategory
                      title="Aadhar Card (Old)"
                      files={getOldDocuments(
                        "aadharCardImages"
                      )}
                      showBadge
                      badge="Original"
                    />
                  )}

                  {getNewDocuments("aadharCardImages").length > 0 && (
                    <DocCategory
                      title="Aadhar Card (Re-uploaded)"
                      files={getNewDocuments(
                        "aadharCardImages"
                      )}
                      showBadge
                      badge="Updated"
                    />
                  )}

                  {getOldDocuments("aadharCardImages").length === 0 &&
                    getNewDocuments("aadharCardImages").length === 0 && (
                      <DocCategory
                        title="Aadhar Card"
                        files={[]}
                      />
                    )}

                  {/* PAN */}
                  {getOldDocuments("panCardImages").length > 0 && (
                    <DocCategory
                      title="PAN Card (Old)"
                      files={getOldDocuments("panCardImages")}
                      showBadge
                      badge="Original"
                    />
                  )}

                  {getNewDocuments("panCardImages").length > 0 && (
                    <DocCategory
                      title="PAN Card (Re-uploaded)"
                      files={getNewDocuments("panCardImages")}
                      showBadge
                      badge="Updated"
                    />
                  )}

                  {getOldDocuments("panCardImages").length === 0 &&
                    getNewDocuments("panCardImages").length === 0 && (
                      <DocCategory
                        title="PAN Card"
                        files={[]}
                      />
                    )}

                  {/* OLD POLICY */}
                  {getOldDocuments("oldPolicyImages").length > 0 && (
                    <DocCategory
                      title="Old Policy (Old)"
                      files={getOldDocuments(
                        "oldPolicyImages"
                      )}
                      showBadge
                      badge="Original"
                    />
                  )}

                  {getNewDocuments("oldPolicyImages").length > 0 && (
                    <DocCategory
                      title="Old Policy (Re-uploaded)"
                      files={getNewDocuments(
                        "oldPolicyImages"
                      )}
                      showBadge
                      badge="Updated"
                    />
                  )}

                  {getOldDocuments("oldPolicyImages").length === 0 &&
                    getNewDocuments("oldPolicyImages").length === 0 && (
                      <DocCategory
                        title="Old Policy"
                        files={[]}
                      />
                    )}

                  {/* OTHER */}
                  {getOldDocuments("otherImages").length > 0 && (
                    <DocCategory
                      title="Other Documents (Old)"
                      files={getOldDocuments("otherImages")}
                      showBadge
                      badge="Original"
                    />
                  )}

                  {getNewDocuments("otherImages").length > 0 && (
                    <DocCategory
                      title="Other Documents (Re-uploaded)"
                      files={getNewDocuments("otherImages")}
                      showBadge
                      badge="Updated"
                    />
                  )}

                  {getOldDocuments("otherImages").length === 0 &&
                    getNewDocuments("otherImages").length === 0 && (
                      <DocCategory
                        title="Other Documents"
                        files={[]}
                      />
                    )}

                  {/* ADMIN POLICY */}
                  <DocCategory
                    title="Admin Policy Document"
                    files={
                      Array.isArray(
                        currentApplication.adminPolicyDocument
                      )
                        ? currentApplication.adminPolicyDocument
                        : currentApplication.adminPolicyDocument
                        ? [
                            currentApplication.adminPolicyDocument,
                          ]
                        : []
                    }
                  />
                </div>
              </div>
            </div>

            {/* =================================================
                RIGHT
            ================================================= */}

            <div className="space-y-6">

              {/* DOCUMENT SUMMARY */}
              <div className="border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Shield
                      size={19}
                      className="text-blue-700"
                    />

                    <div>
                      <h3 className="font-bold text-slate-900">
                        Documents Summary
                      </h3>

                      <p className="text-xs text-slate-500">
                        Uploaded documents
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-5">
                  <StatRow
                    label="RC Book"
                    count={
                      currentApplication.rcBookImages?.length
                    }
                  />

                  <StatRow
                    label="Aadhar Card"
                    count={
                      currentApplication.aadharCardImages?.length
                    }
                  />

                  <StatRow
                    label="PAN Card"
                    count={
                      currentApplication.panCardImages?.length
                    }
                  />

                  <StatRow
                    label="Old Policy"
                    count={
                      currentApplication.oldPolicyImages?.length
                    }
                  />

                  <StatRow
                    label="Other Docs"
                    count={
                      currentApplication.otherImages?.length
                    }
                  />
                </div>

                <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Total Documents
                  </p>

                  <p className="mt-1 text-2xl font-bold text-blue-700">
                    {totalDocuments}
                  </p>
                </div>
              </div>

              {/* UPLOAD POLICY */}
              <div className="border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                    Policy Document
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Upload Policy
                  </h3>
                </div>

                <div className="p-5">
                  <label className="flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center hover:border-blue-500 hover:bg-blue-50">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      disabled={
                        currentApplication.status ===
                        "approved"
                      }
                      onChange={(e) =>
                        setSelectedPolicy(
                          e.target.files?.[0] || null
                        )
                      }
                    />

                    <UploadCloud
                      size={30}
                      className="mb-3 text-blue-700"
                    />

                    <h4 className="text-sm font-bold text-slate-900">
                      {selectedPolicy
                        ? "Selected File"
                        : currentApplication.adminPolicyDocument
                        ? "Replace Policy Document"
                        : "Choose Policy Document"}
                    </h4>

                    <p className="mt-1 text-xs text-slate-500">
                      {selectedPolicy
                        ? selectedPolicy.name
                        : "PDF, JPG, JPEG, PNG"}
                    </p>
                  </label>

                  <button
                    onClick={handlePolicyUpload}
                    disabled={
                      !selectedPolicy ||
                      actionLoading === "upload" ||
                      currentApplication.status ===
                        "approved"
                    }
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 bg-blue-700 text-sm font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <UploadCloud size={19} />

                    {actionLoading === "upload"
                      ? "Uploading..."
                      : currentApplication.adminPolicyDocument
                      ? "Replace Policy"
                      : "Upload Policy"}
                  </button>

                  {currentApplication.adminPolicyDocument && (
                    <a
                      href={getFullImageUrl(
                        currentApplication.adminPolicyDocument
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
                    >
                      <Download size={17} />
                      View Uploaded Policy
                    </a>
                  )}
                </div>
              </div>

              {/* STATUS */}
              <div className="border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                    Application Status
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Approve or Reject
                  </h3>
                </div>

                <div className="p-5">

                  {!currentApplication.adminPolicyDocument &&
                    currentApplication.status !== "approved" &&
                    currentApplication.status !== "rejected" && (
                      <div className="mb-4 border border-yellow-200 bg-yellow-50 p-3">
                        <p className="text-sm font-medium text-yellow-700">
                          Upload policy document before approving.
                        </p>
                      </div>
                    )}

                  <div className="grid gap-3">

                    {/* APPROVE */}
                    <button
                      onClick={() => {
                        if (
                          !currentApplication.adminPolicyDocument
                        ) {
                          toast.error(
                            "Upload policy document first"
                          );
                          return;
                        }

                        setPendingStatus("approved");
                        setShowConfirmPopup(true);
                      }}
                      disabled={
                        actionLoading === "approved" ||
                        currentApplication.status ===
                          "approved" ||
                        currentApplication.status ===
                          "rejected" ||
                        !currentApplication.adminPolicyDocument
                      }
                      className="flex h-12 items-center justify-center gap-2 bg-green-600 text-sm font-bold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <CheckCircle2 size={19} />

                      {actionLoading === "approved"
                        ? "Approving..."
                        : currentApplication.status ===
                          "approved"
                        ? "Already Approved"
                        : "Approve"}
                    </button>

                    {/* REJECT */}
                    <button
                      onClick={() =>
                        setShowRejectBox(true)
                      }
                      disabled={
                        actionLoading === "rejected" ||
                        currentApplication.status ===
                          "approved" ||
                        currentApplication.status ===
                          "rejected"
                      }
                      className="flex h-12 items-center justify-center gap-2 bg-red-600 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <XCircle size={19} />

                      {actionLoading === "rejected"
                        ? "Rejecting..."
                        : currentApplication.status ===
                          "rejected"
                        ? "Already Rejected"
                        : "Reject"}
                    </button>
                  </div>

                  {/* REJECT BOX */}
                  {showRejectBox && (
                    <div className="mt-5 border border-red-200 bg-red-50 p-4">
                      <label className="text-sm font-bold text-red-700">
                        Rejection Reason
                      </label>

                      <textarea
                        rows={4}
                        value={rejectReason}
                        onChange={(e) =>
                          setRejectReason(e.target.value)
                        }
                        placeholder="Enter rejection reason..."
                        className="mt-2 w-full resize-none border border-red-200 bg-white p-3 text-sm outline-none focus:border-red-500"
                      />

                      <div className="mt-3 flex gap-3">
                        <button
                          onClick={() => {
                            if (!rejectReason.trim()) {
                              toast.error(
                                "Please enter rejection reason"
                              );
                              return;
                            }

                            setPendingStatus("rejected");
                            setShowConfirmPopup(true);
                            setShowRejectBox(false);
                          }}
                          className="flex-1 bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                        >
                          Submit Reject
                        </button>

                        <button
                          onClick={() => {
                            setShowRejectBox(false);
                            setRejectReason("");
                          }}
                          className="flex-1 border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* WHATSAPP */}
              <div className="border border-green-200 bg-green-50 p-5">
                <button
                  onClick={handleShareWhatsApp}
                  className="flex h-12 w-full items-center justify-center gap-2 bg-[#25d366] text-sm font-bold text-white hover:bg-[#1ebe5b]"
                >
                  <MessageCircle size={20} />
                  Share on WhatsApp
                </button>

                <p className="mt-2 text-center text-xs text-slate-500">
                  Share application details instantly
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRM POPUP */}
      {showConfirmPopup && (
        <ConfirmPopup
          pendingStatus={pendingStatus}
          rejectReason={rejectReason}
          loading={actionLoading === pendingStatus}
          onCancel={() => {
            setShowConfirmPopup(false);
            setPendingStatus("");
          }} 
          onConfirm={() =>
            handleStatusUpdate(pendingStatus)
          }
        />
      )}
    </div>
  );
};

export default ApplicationDetail;