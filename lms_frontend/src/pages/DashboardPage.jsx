import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ProfilePage from "./ProfilePage";
import UsersPage from "./UsersPage";
import RegisterPage from "./RegisterPage";
import Course from "./Course";
import CourseForm from "./CourseForm";
import CourseUpdateForm from "./CourseUpdateForm";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";
import SidebarIcon from "../components/SidebarIcon";
import { LayoutDashboard, Users, UserPlus, BookOpen } from "lucide-react";

function DashboardPage() {
  const { logout, token } = useAuth();
  const [user, setUser] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (token) {
      axios
        .get("http://localhost:8000/api/user/profile/", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setUser(res.data);
          setIsAdmin(res.data.role === "admin");
        })
        .catch((err) => console.error(err));
    }
  }, [token]);

  const navItems = [
    {
      label: "Dashboard",
      icon: <SidebarIcon icon={LayoutDashboard} className="text-blue-600"/>,
      onClick: () => {
        setCurrentPage("dashboard");
        setShowProfile(false);
      },
      active: currentPage === "dashboard",
    },
    ...(isAdmin
      ? [
          {
            label: "Users",
            icon: <SidebarIcon icon={Users} className="text-gray-700"/>,
            onClick: () => setCurrentPage("users"),
            active: currentPage === "users",
          },
          {
            label: "Register",
            icon: <SidebarIcon icon={UserPlus} className="text-green-600"/>,
            onClick: () => setCurrentPage("register"),
            active: currentPage === "register",
          },
          {
            label: "Courses",
            icon: <SidebarIcon icon={BookOpen} className="text-orange-600" />,
            onClick: () => setCurrentPage("courses"),
            active:
              currentPage === "courses" ||
              currentPage === "create-course" ||
              currentPage === "update-course",
          },
        ]
      : []),
  ];

  const renderContent = () => {
    switch (currentPage) {
      case "profile":
        return <ProfilePage />;
      case "users":
        return <UsersPage />;
      case "register":
        return <RegisterPage />;
      case "courses":
        return (
          <Course
            setCurrentPage={setCurrentPage}
            setSelectedCourseId={setSelectedCourseId}
          />
        );
      case "create-course":
        return (
          <CourseForm
            onSuccess={() => setCurrentPage("courses")}
            onCancel={() => setCurrentPage("courses")}
          />
        );
      case "update-course":
        return (
          <CourseUpdateForm
            courseId={selectedCourseId}
            onSuccess={() => setCurrentPage("courses")}
            onCancel={() => setCurrentPage("courses")}
          />
        );
      default:
        return (
          <div className="w-full text-center">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">
              Welcome to Fail To Learn Application!
            </h2>
            <p className="text-gray-500 text-lg mb-6">
              Use the sidebar to navigate your Fail To Learn features.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-5 rounded-xl shadow border border-gray-100 hover:shadow-md transition-all">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Total User
                </h3>
                <p className="text-gray-600 text-sm">
                  Total No of Students
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow border border-gray-100 hover:shadow-md transition-all">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Total Courses
                </h3>
                <p className="text-gray-600 text-sm">
                  Total Instructors
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow border border-gray-100 hover:shadow-md transition-all">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Notifications
                </h3>
                <p className="text-gray-600 text-sm">
                  Stay updated with important announcements.
                </p>
              </div>
            </div>
          </div>
        );
    }
  };


  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-50 to-green-50">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        navItems={navItems}
      />
      <div className="flex-1 flex flex-col">
        <Topbar
          user={user}
          showProfile={showProfile}
          setShowProfile={setShowProfile}
          logout={logout}
          setCurrentPage={setCurrentPage}
        />
        <main className="p-6">{renderContent()}</main>
      </div>
    </div>
  );
}

export default DashboardPage;
