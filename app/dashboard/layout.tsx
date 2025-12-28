/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { logout, validateToken } from "@/lib/api/auth";
import { getAuthToken } from "@/lib/utils/api";
import { UserProvider, useUser } from "./context/UserContext";

// Inner component that uses UserContext hook (must be inside UserProvider)
function DashboardContent({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isCheckingRole, setIsCheckingRole] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading: userLoading } = useUser();

  // Check authentication and validate token on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();

      if (!token) {
        toast.error("Please sign in to continue");
        router.push("/auth/login");
        return;
      }

      // Validate token by checking if it's still valid
      const isValid = await validateToken();

      if (!isValid) {
        toast.error("Your session has expired. Please login again.");
        router.push("/auth/login");
        return;
      }
    };

    checkAuth();
  }, [router]);

  // Additional role check as safeguard (UserContext also checks, but this ensures immediate logout)
  useEffect(() => {
    // Wait for user data to load
    if (userLoading) {
      setIsCheckingRole(true);
      return;
    }

    // If user is loaded, check role
    if (user) {
      if (user.role !== "AGENT") {
        const handleRoleMismatch = async () => {
          toast.error("Access denied. This dashboard is for brokers only.");
          await logout();
          router.push("/auth/login");
        };
        handleRoleMismatch();
        setIsCheckingRole(false);
      } else {
        // User has correct role, allow access
        setIsCheckingRole(false);
      }
    } else {
      // No user data, still checking
      setIsCheckingRole(true);
    }
  }, [user, userLoading, router]);

  // Listen for session expired events from API interceptor
  useEffect(() => {
    const handleSessionExpired = (event: CustomEvent) => {
      toast.error(event.detail.message);
      router.push("/auth/login");
    };

    window.addEventListener(
      "auth:session-expired",
      handleSessionExpired as EventListener
    );

    return () => {
      window.removeEventListener(
        "auth:session-expired",
        handleSessionExpired as EventListener
      );
    };
  }, [router]);

  // Handle sidebar state based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    // Set initial state
    handleResize();

    // Listen for resize events
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: "grid" },
    { name: "Purchases", href: "/dashboard/purchases", icon: "cart" },
    { name: "Wallet", href: "/dashboard/wallet", icon: "wallet" },
    { name: "Network", href: "/dashboard/network", icon: "network" },
    { name: "Settings", href: "/dashboard/settings", icon: "gear" },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "grid":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
            />
          </svg>
        );
      case "cart":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        );
      case "wallet":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
            />
          </svg>
        );
      case "network":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
            />
          </svg>
        );
      case "gear":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  // Show loader while checking role or loading user
  if (isCheckingRole || userLoading) {
    return (
      <div className="min-h-screen bg-[#f6f7fb] flex items-center justify-center">
        <div className="text-center">
          <svg
            className="animate-spin h-12 w-12 text-secondary mx-auto mb-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p className="text-gray-600">Verifying access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Hamburger Menu Button - Mobile Only */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-40 md:hidden bg-white p-2.5 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6 text-gray-900"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isSidebarOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-secondary transition-all duration-300 z-30 ${
          isSidebarOpen
            ? "w-64 translate-x-0"
            : "-translate-x-full md:translate-x-0 md:w-20"
        }`}
      >
        <div
          className={`flex flex-col h-full relative z-10 ${
            isSidebarOpen ? "p-4 md:p-6" : "p-2 md:p-2"
          }`}
        >
          {/* Logo */}
          <div
            className={`flex items-center ${
              isSidebarOpen
                ? "mb-8 justify-between"
                : "mb-6 md:mb-8 justify-center"
            }`}
          >
            {isSidebarOpen ? (
              <>
                <span className="text-primary font-bold text-xl whitespace-nowrap">
                  <img src="/adminLogo.svg" alt="" />
                </span>
                {/* Toggle button for desktop */}
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="text-white/70 hover:text-white md:block hidden"
                  aria-label="Collapse sidebar"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                    />
                  </svg>
                </button>
              </>
            ) : (
              <>
                {/* Expand button when collapsed on desktop */}
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="text-white/70 hover:text-white md:block hidden"
                  aria-label="Expand sidebar"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 5l7 7-7 7M5 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </>
            )}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden text-white/70 hover:text-white ml-auto"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    // Close sidebar on mobile when navigation item is clicked
                    if (window.innerWidth < 768) {
                      setIsSidebarOpen(false);
                    }
                  }}
                  className={`flex items-center py-3 rounded-lg transition-colors ${
                    isSidebarOpen ? "px-4 justify-start" : "px-0 justify-center"
                  } ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                  title={!isSidebarOpen ? item.name : undefined}
                >
                  {getIcon(item.icon)}
                  {isSidebarOpen && (
                    <span className="ml-3 font-medium">{item.name}</span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <button
            onClick={async () => {
              setIsLoggingOut(true);
              try {
                await logout();
                toast.success("Logged out successfully");
                router.push("/auth/login");
              } catch (error) {
                // Even if API call fails, clear token and redirect
                console.error("Logout error:", error);
                toast.success("Logged out successfully");
                router.push("/auth/login");
              } finally {
                setIsLoggingOut(false);
              }
            }}
            disabled={isLoggingOut}
            className={`flex bg-white items-center py-3 rounded-lg text-[#C72323] hover:bg-white/80 hover:text-[#C72323] transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              isSidebarOpen ? "px-4 justify-start" : "px-0 justify-center"
            }`}
            title={!isSidebarOpen ? "Logout" : undefined}
          >
            {isLoggingOut ? (
              <svg
                className="animate-spin w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            )}
            {isSidebarOpen && (
              <span className="ml-3 font-medium">
                {isLoggingOut ? "Logging out..." : "Logout"}
              </span>
            )}
          </button>
        </div>

        {/* Background Pattern */}
        <div className="absolute bottom-0 left-0 w-full h-full  pointer-events-none overflow-hidden">
          <div className="absolute bottom-20 text-white text-9xl font-bold transform -rotate-12">
            <img src="/union.svg" alt="" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${
          isSidebarOpen ? "md:ml-64" : "md:ml-20"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UserProvider>
      <DashboardContent>{children}</DashboardContent>
    </UserProvider>
  );
}
