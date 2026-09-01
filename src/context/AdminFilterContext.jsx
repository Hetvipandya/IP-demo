import React, { createContext, useState } from "react";

export const AdminFilterContext = createContext();

export const AdminFilterProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [onExcelDownload, setOnExcelDownload] = useState(null);

  return (
    <AdminFilterContext.Provider value={{ 
      searchQuery, 
      setSearchQuery, 
      showFilters, 
      setShowFilters,
      onExcelDownload,
      setOnExcelDownload
    }}>
      {children}
    </AdminFilterContext.Provider>
  );
};
