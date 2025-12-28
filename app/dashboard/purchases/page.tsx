/* eslint-disable @next/next/no-img-element */
"use client";

import DashboardHeader from "../components/DashboardHeader";

export default function PurchasesPage() {
  const purchases = [
    {
      customer: "Matt Ashimolowo",
      purchaseId: "#BFX-10293",
      date: "2025-10-20",
      amount: "₦0.00",
      status: "Completed",
    },
    {
      customer: "Sara Henderson",
      purchaseId: "#BFX-10294",
      date: "2025-10-21",
      amount: "₦0.00",
      status: "In Progress",
    },
    {
      customer: "James Tan",
      purchaseId: "#BFX-10295",
      date: "2025-10-22",
      amount: "₦0.00",
      status: "Completed",
    },
    {
      customer: "Emily Wang",
      purchaseId: "#BFX-10296",
      date: "2025-10-23",
      amount: "₦0.00",
      status: "Completed",
    },
    {
      customer: "Daniel Kline",
      purchaseId: "#BFX-10297",
      date: "2025-10-24",
      amount: "₦0.00",
      status: "Declined",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <DashboardHeader title="Bflexi Broker Purchases" />

      {/* Main Content */}
      <div className="p-4 md:p-8">
        {/* Filter and Action Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by customer name or ID..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 bg-[#0000000D] focus:ring-primary focus:border-transparent outline-none"
            />
          </div>
          <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary bg-[#0000000D] focus:border-transparent outline-none">
            <option>Status: All</option>
            <option>Completed</option>
            <option>In Progress</option>
            <option>Declined</option>
          </select>
          <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary bg-[#0000000D] focus:border-transparent outline-none">
            <option>Date Range</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
          <button className="bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
            <img src="/cart.svg" alt="" />
            Make Purchase
          </button>
        </div>

        {/* Purchases Table */}
        <div className="bg-white rounded-lg overflow-hidden">
          <div className="overflow-x-auto -mx-4 md:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      CUSTOMER
                    </th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      PURCHASE ID
                    </th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      DATE
                    </th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      AMOUNT
                    </th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      STATUS
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {purchases.map((purchase, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm font-medium text-gray-900">
                        {purchase.customer}
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-500">
                        {purchase.purchaseId}
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-500">
                        {purchase.date}
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm font-medium text-gray-900">
                        {purchase.amount}
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          purchase.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : purchase.status === "In Progress"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {purchase.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 md:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs md:text-sm text-gray-600">Showing 1-5 of 100</div>
            <div className="flex items-center space-x-2">
              <button className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                Previous
              </button>
              <button className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-white bg-gray-300 rounded-lg">
                1
              </button>
              <button className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-white bg-gray-300 rounded-lg">
                2
              </button>
              <button className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-white bg-primary rounded-lg">
                3
              </button>
              <button className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
