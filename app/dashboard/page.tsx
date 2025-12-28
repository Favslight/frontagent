/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import DashboardHeader from "./components/DashboardHeader";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader title="Bflexi Broker Dashboard" />

      {/* Main Content */}
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Total Purchases",
              amount: "₦200,000.00",
              lifetime: "Lifetime: ₦200,000.00",
              icon: "cart",
              color: "text-black",
            },
            {
              title: "Total Bonuses",
              amount: "₦40,000.00",
              lifetime: "Lifetime: ₦40,000.00",
              icon: "gift",
              color: "text- black",
            },
            {
              title: "Available Wallet Balance",
              amount: "₦20,000.00",
              lifetime: "Lifetime: ₦20,000.00",
              icon: "wallet",
              color: "text-[#41A94E]",
            },
            {
              title: "Pending Bonuses",
              amount: "₦20,000.00",
              lifetime: "Lifetime: ₦20,000.00",
              icon: "pending",
              color: "text-[#FFCD0F]",
            },
          ].map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <p className="text-gray-600 text-sm mb-2">{card.title}</p>
              <p className={`text-2xl font-bold mb-1 ${card.color}`}>
                {card.amount}
              </p>
              <p className="text-gray-500 text-xs">{card.lifetime}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 w-full h-full gap-5">
          <div className="lg:col-span-2 space-y-5 h-full">
            {/* Broker Tier Card */}
            <div className="bg-white rounded-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4">
                Broker Tier: Gold
              </h2>
              <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute inset-0 bg-yellow-400"
                  style={{ width: "75%" }}
                ></div>
              </div>
              <p className="mt-2 text-sm md:text-base text-gray-600">
                Next Tier: Platinum at ₦100,000.00
              </p>
            </div>

            {/* Network Overview */}
            <div className="space-y-4 bg-white p-4 md:p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Network Overview
              </h2>

              {/* Active Sub-Brokers Card */}
              <div className="bg-[#f6f7fb] rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">
                    Active Sub-Brokers
                  </p>
                  <p className="text-2xl font-bold text-gray-900">3/5</p>
                </div>
                <img src="/agents.svg" alt="" />
              </div>

              {/* Sub-Brokers Purchase Card */}
              <div className="bg-[#f6f7fb] rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">
                    Sub-Brokers Purchase (Per Month)
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    ₦100,000.00
                  </p>
                </div>
                <img src="/chart.svg" alt="" />
              </div>

              {/* Network Commission Card */}
              <div className="bg-[#f6f7fb] rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">
                    Network Commission (Per Month)
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    ₦100,000.00
                  </p>
                </div>
                <img src="/currency.svg" alt="" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-5 h-full">
            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-white rounded-lg p-4 md:p-6">
              <Link
                href="/dashboard/purchases"
                className="bg-primary text-white px-6 py-3 rounded-full gap-2 font-medium hover:bg-primary/90 transition-colors flex items-center justify-center"
              >
                <img src="/cart.svg" alt="" />
                Make Purchase
              </Link>
              <Link
                href="/dashboard/wallet"
                className="bg-primary/10 text-primary px-6 py-3 rounded-full gap-2 font-medium hover:bg-primary/20 transition-colors flex items-center justify-center"
              >
                <img src="/cash.svg" alt="" />
                Request Withdrawal
              </Link>
              <Link
                href="/dashboard/network"
                className="bg-secondary text-white px-6 py-3 rounded-full gap-2 font-medium hover:bg-secondary/90 transition-colors flex items-center justify-center"
              >
                <img src="/invite.svg" alt="" />
                Invite Brokers
              </Link>
            </div>

            {/* Transactions Table */}
            <div className="bg-white rounded-lg p-4 md:p-6 overflow-hidden">
              <div className="border-b border-gray-200">
                <div className="flex overflow-x-auto">
                  <button className="px-4 md:px-6 py-3 text-xs md:text-sm font-medium text-gray-900 border-b-2 border-primary whitespace-nowrap">
                    Purchases
                  </button>
                  <button className="px-4 md:px-6 py-3 text-xs md:text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap">
                    Bonuses
                  </button>
                  <button className="px-4 md:px-6 py-3 text-xs md:text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap">
                    Commissions
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto -mx-4 md:mx-0">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CUSTOMER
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
                    {[
                      {
                        customer: "Matt Ashimolowo",
                        date: "2025-10-20",
                        amount: "₦100,000.00",
                        status: "Completed",
                      },
                      {
                        customer: "Lisa Wang",
                        date: "2025-11-15",
                        amount: "₦100,000.00",
                        status: "In Progress",
                      },
                      {
                        customer: "Carlos Mendoza",
                        date: "2025-12-01",
                        amount: "₦100,000.00",
                        status: "Declined",
                      },
                      {
                        customer: "Aisha Patel",
                        date: "2025-09-10",
                        amount: "₦100,000.00",
                        status: "Completed",
                      },
                    ].map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm font-medium text-gray-900">
                          {row.customer}
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-500">
                          {row.date}
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm font-medium text-gray-900">
                          {row.amount}
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              row.status === "Completed"
                                ? "bg-green-100 text-green-800"
                                : row.status === "In Progress"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Earnings Chart */}
        <div className="bg-white rounded-lg shadow p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">
            Monthly Earnings Trend (Last 6 Months)
          </h2>
          <div className="h-64 md:h-78 flex items-end justify-between gap-1 md:gap-2">
            {[
              { month: "May", amount: 1200, isGreen: false },
              { month: "June", amount: 1800, isGreen: false },
              { month: "July", amount: 2800, isGreen: true },
              { month: "August", amount: 1500, isGreen: false },
              { month: "September", amount: 2200, isGreen: true },
              { month: "October", amount: 1900, isGreen: false },
            ].map((bar, index) => (
              <div
                key={index}
                className="flex-1 flex flex-col items-center h-full"
              >
                <div className="flex-1 flex items-end w-[50]">
                  <div
                    className={`w-full rounded-t-[10px] ${
                      bar.isGreen ? "bg-primary" : "bg-secondary"
                    }`}
                    style={{
                      height: `${Math.max((bar.amount / 3000) * 100, 10)}%`,
                      minHeight: "20px",
                    }}
                  ></div>
                </div>
                <p className="mt-2 text-xs text-gray-600 whitespace-nowrap">
                  {bar.month}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
