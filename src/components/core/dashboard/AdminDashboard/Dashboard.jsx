import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../../../../services/operations/userApi";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AdminDashboardSkeleton } from "../../../common/skeletons/AdminDashboardSkeleton";

export const Dashboard = () => {
  const [Loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  useEffect(() => {
    async function GetDashboardStats() {
      try {
        setLoading(true);
        const data = await getDashboardStats();
        setDashboardData(data?.data?.data);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    }
    GetDashboardStats();
  }, []);

  return (
    <div className="w-full p-4">
      {Loading ? (
        <AdminDashboardSkeleton />
      ) : dashboardData ? (
        <div className="w-full flex flex-col gap-2">
          <div>
            <div className="text-2xl">Dashboard</div>
            <div>Welcome back, Admin &#128079;</div>
          </div>
          <div className="bg-white grid sm:grid-cols-2 grid-cols-1 gap-2 border border-gray-200 rounded-xl p-2">
            <div className="border border-gray-200 rounded-lg p-2">
              <div className="text-sm text-gray-500">Total Revenue</div>
              <div className="flex items-center font-bold text-lg">
                &#8377;
                {Number(dashboardData?.totalRevenue || 0).toLocaleString(
                  "en-IN",
                )}
              </div>
              <div className="text-sm text-gray-500">All time revenue</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-2">
              <div className="text-sm text-gray-500">Total Orders</div>
              <div className="text-lg font-semibold">
                {dashboardData?.totalOrders}
              </div>
              <div className="text-sm text-gray-500">All orders</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-2">
              <div className="text-sm text-gray-500">Customers</div>
              <div className="text-lg font-semibold">
                {dashboardData?.totalCustomers}
              </div>
              <div className="text-sm text-gray-500">Registered Customers</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-2">
              <div className="text-sm text-gray-500">Delivered Orders</div>
              <div className="text-lg font-semibold">
                {dashboardData?.deliveredOrders}
              </div>
              <div className="text-sm text-gray-500">
                Successfully delivered
              </div>
            </div>
          </div>
          <div className="bg-white flex flex-col gap-2 rounded-xl p-2 border border-gray-200">
            <div className="flex justify-between">
              <div className="text-lg font-semibold">Orders Overview</div>
              <div className="text-gray-500">
                {dashboardData?.totalOrders} Total
              </div>
            </div>
            <div className="grid sm:grid-cols-2 grid-cols-1 gap-2">
              <div className="flex justify-between border border-gray-200 rounded-lg p-2 bg-yellow-200">
                <div className="flex gap-2 items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-600"></div>
                  <div className="text-yellow-600">Pending</div>
                </div>
                <div className="text-yellow-600">
                  {dashboardData?.pendingOrders}
                </div>
              </div>
              <div className="flex justify-between border border-gray-200 rounded-lg p-2 bg-purple-200">
                <div className="flex gap-2 items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-purple-600"></div>
                  <div className="text-purple-600">Placed</div>
                </div>
                <div className="text-purple-600">
                  {dashboardData?.placedOrders}
                </div>
              </div>
              <div className="flex justify-between border border-gray-200 rounded-lg p-2 bg-blue-200">
                <div className="flex gap-2 items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <div className="text-blue-600">Paid</div>
                </div>
                <div className="text-blue-600">{dashboardData?.paidOrders}</div>
              </div>
              <div className="flex justify-between border border-gray-200 rounded-lg p-2 bg-red-200">
                <div className="flex gap-2 items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-red-600"></div>
                  <div className="text-red-600">Failed</div>
                </div>
                <div className="text-red-600">
                  {dashboardData?.failedOrders}
                </div>
              </div>
              <div className="flex justify-between border border-gray-200 rounded-lg p-2 bg-orange-200">
                <div className="flex gap-2 items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-orange-600"></div>
                  <div className="text-orange-600">Cancelled</div>
                </div>
                <div className="text-orange-600">
                  {dashboardData?.cancelledOrders}
                </div>
              </div>
              <div className="flex justify-between border border-gray-200 rounded-lg p-2 bg-green-200">
                <div className="flex gap-2 items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <div className="text-green-600">Delivered</div>
                </div>
                <div className="text-green-600">
                  {dashboardData?.deliveredOrders}
                </div>
              </div>
            </div>
          </div>
          <div className="p-2 flex flex-col gap-2 rounded-lg border border-gray-200 bg-white">
            <div className="text-xl font-semibold">Revenue Overview</div>
            <div className="text-gray-500 text-sm">
              Revenue for the last 7 days
            </div>
            <ResponsiveContainer width="100%" height="300">
              <AreaChart data={dashboardData?.revenueChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  interval={0}
                  dataKey="date"
                  tickFormatter={(date) =>
                    new Date(date).toLocaleDateString("en-US", {
                      weekday: "short",
                    })
                  }
                  axisLine={{ stroke: "#5B21B6" }}
                  tick={{ fill: "#5B21B6" }}
                />
                <YAxis
                  axisLine={{ stroke: "#5B21B6" }}
                  tick={{ fill: "#5B21B6" }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#5B21B6"
                  fill="#7C3AED"
                  fillOpacity={0.15}
                  tick={{ fill: "#5B21B6" }}
                />
                <Tooltip
                  cursor={false}
                  labelFormatter={(date) =>
                    new Date(date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  }
                  contentStyle={{
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                    border: "1px solid #e5e7eb",
                    padding: "8px 12px",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div>Failed to load dashboard data</div>
      )}
    </div>
  );
};
