import React from "react";
import { Sidebar } from "../components/core/dashboard/Sidebar";
import { Outlet } from "react-router-dom";

export const Dashboard = () => {
  return (
    <div className="relative flex h-[calc(100vh-3.5rem)]">
      <Sidebar />
      <div className="h-[calc(100vh-3.5rem)] flex-1 bg-violet-50 pt-6 pb-6 overflow-y-scroll">
        <div className="mx-auto flex w-11/12 max-w-5xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
