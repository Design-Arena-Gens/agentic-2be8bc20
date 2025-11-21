"use client";

import { useState } from "react";
import {
  Users,
  Calendar,
  FileText,
  Clock,
  TrendingUp,
  UserPlus,
  ClipboardList,
  Settings,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  User,
  Mail,
  Phone,
  Briefcase,
} from "lucide-react";

interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  status: string;
  joinDate: string;
}

interface LeaveRequest {
  id: number;
  employeeName: string;
  type: string;
  startDate: string;
  endDate: string;
  status: "pending" | "approved" | "rejected";
  days: number;
}

interface Attendance {
  id: number;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "present" | "late" | "absent";
}

export default function HRAutomationSystem() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 1,
      name: "أحمد محمد",
      position: "مدير تقني",
      department: "تكنولوجيا المعلومات",
      email: "ahmed@company.com",
      phone: "0501234567",
      status: "نشط",
      joinDate: "2023-01-15",
    },
    {
      id: 2,
      name: "فاطمة علي",
      position: "محاسبة",
      department: "المالية",
      email: "fatima@company.com",
      phone: "0509876543",
      status: "نشط",
      joinDate: "2023-03-20",
    },
    {
      id: 3,
      name: "محمد حسن",
      position: "مهندس برمجيات",
      department: "تكنولوجيا المعلومات",
      email: "mohammed@company.com",
      phone: "0505555555",
      status: "نشط",
      joinDate: "2023-06-10",
    },
  ]);

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    {
      id: 1,
      employeeName: "أحمد محمد",
      type: "إجازة سنوية",
      startDate: "2024-12-01",
      endDate: "2024-12-05",
      status: "pending",
      days: 5,
    },
    {
      id: 2,
      employeeName: "فاطمة علي",
      type: "إجازة مرضية",
      startDate: "2024-11-25",
      endDate: "2024-11-26",
      status: "approved",
      days: 2,
    },
  ]);

  const [attendance, setAttendance] = useState<Attendance[]>([
    {
      id: 1,
      employeeName: "أحمد محمد",
      date: "2024-11-21",
      checkIn: "08:00",
      checkOut: "17:00",
      status: "present",
    },
    {
      id: 2,
      employeeName: "فاطمة علي",
      date: "2024-11-21",
      checkIn: "08:30",
      checkOut: "17:30",
      status: "late",
    },
    {
      id: 3,
      employeeName: "محمد حسن",
      date: "2024-11-21",
      checkIn: "08:15",
      checkOut: "17:15",
      status: "present",
    },
  ]);

  const [newEmployee, setNewEmployee] = useState({
    name: "",
    position: "",
    department: "",
    email: "",
    phone: "",
  });

  const handleApproveLeave = (id: number) => {
    setLeaveRequests(
      leaveRequests.map((req) =>
        req.id === id ? { ...req, status: "approved" as const } : req
      )
    );
  };

  const handleRejectLeave = (id: number) => {
    setLeaveRequests(
      leaveRequests.map((req) =>
        req.id === id ? { ...req, status: "rejected" as const } : req
      )
    );
  };

  const handleAddEmployee = () => {
    if (
      newEmployee.name &&
      newEmployee.position &&
      newEmployee.department &&
      newEmployee.email &&
      newEmployee.phone
    ) {
      const employee: Employee = {
        id: employees.length + 1,
        ...newEmployee,
        status: "نشط",
        joinDate: new Date().toISOString().split("T")[0],
      };
      setEmployees([...employees, employee]);
      setNewEmployee({
        name: "",
        position: "",
        department: "",
        email: "",
        phone: "",
      });
    }
  };

  const stats = [
    {
      title: "إجمالي الموظفين",
      value: employees.length,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "طلبات الإجازة المعلقة",
      value: leaveRequests.filter((r) => r.status === "pending").length,
      icon: Clock,
      color: "bg-yellow-500",
    },
    {
      title: "الحضور اليوم",
      value: attendance.filter((a) => a.status !== "absent").length,
      icon: CheckCircle2,
      color: "bg-green-500",
    },
    {
      title: "التأخيرات اليوم",
      value: attendance.filter((a) => a.status === "late").length,
      icon: AlertCircle,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Briefcase className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">نظام أتمتة الموارد البشرية</h1>
                <p className="text-blue-100 text-sm">إدارة شاملة للموارد البشرية</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 space-x-reverse">
              <Settings className="w-6 h-6 cursor-pointer hover:text-blue-200" />
              <User className="w-6 h-6" />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 space-x-reverse overflow-x-auto">
            {[
              { id: "dashboard", label: "لوحة التحكم", icon: BarChart3 },
              { id: "employees", label: "الموظفين", icon: Users },
              { id: "leave", label: "الإجازات", icon: Calendar },
              { id: "attendance", label: "الحضور", icon: Clock },
              { id: "reports", label: "التقارير", icon: FileText },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 space-x-reverse px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                    : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              لوحة التحكم الرئيسية
            </h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-800">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 ml-2" />
                  آخر طلبات الإجازة
                </h3>
                <div className="space-y-3">
                  {leaveRequests.slice(0, 3).map((req) => (
                    <div
                      key={req.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-800">
                          {req.employeeName}
                        </p>
                        <p className="text-sm text-gray-600">{req.type}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          req.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : req.status === "approved"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {req.status === "pending"
                          ? "معلق"
                          : req.status === "approved"
                          ? "موافق عليه"
                          : "مرفوض"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <ClipboardList className="w-5 h-5 ml-2" />
                  حضور اليوم
                </h3>
                <div className="space-y-3">
                  {attendance.map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-800">
                          {att.employeeName}
                        </p>
                        <p className="text-sm text-gray-600">
                          {att.checkIn} - {att.checkOut}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          att.status === "present"
                            ? "bg-green-100 text-green-800"
                            : att.status === "late"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {att.status === "present"
                          ? "حاضر"
                          : att.status === "late"
                          ? "متأخر"
                          : "غائب"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Employees Tab */}
        {activeTab === "employees" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">إدارة الموظفين</h2>
              <button
                onClick={() => {
                  const modal = document.getElementById("addEmployeeModal");
                  if (modal) modal.classList.remove("hidden");
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 space-x-reverse"
              >
                <UserPlus className="w-5 h-5" />
                <span>إضافة موظف جديد</span>
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        الاسم
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        المسمى الوظيفي
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        القسم
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        البريد الإلكتروني
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        الهاتف
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        الحالة
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        تاريخ التعيين
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {employees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-800">
                          {emp.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800">
                          {emp.position}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800">
                          {emp.department}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {emp.email}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {emp.phone}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                            {emp.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {emp.joinDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Add Employee Modal */}
            <div
              id="addEmployeeModal"
              className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            >
              <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  إضافة موظف جديد
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم
                    </label>
                    <input
                      type="text"
                      value={newEmployee.name}
                      onChange={(e) =>
                        setNewEmployee({ ...newEmployee, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      المسمى الوظيفي
                    </label>
                    <input
                      type="text"
                      value={newEmployee.position}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          position: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      القسم
                    </label>
                    <input
                      type="text"
                      value={newEmployee.department}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          department: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      value={newEmployee.email}
                      onChange={(e) =>
                        setNewEmployee({ ...newEmployee, email: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الهاتف
                    </label>
                    <input
                      type="tel"
                      value={newEmployee.phone}
                      onChange={(e) =>
                        setNewEmployee({ ...newEmployee, phone: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex space-x-3 space-x-reverse mt-6">
                  <button
                    onClick={() => {
                      handleAddEmployee();
                      const modal = document.getElementById("addEmployeeModal");
                      if (modal) modal.classList.add("hidden");
                    }}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    إضافة
                  </button>
                  <button
                    onClick={() => {
                      const modal = document.getElementById("addEmployeeModal");
                      if (modal) modal.classList.add("hidden");
                    }}
                    className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Leave Requests Tab */}
        {activeTab === "leave" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">إدارة الإجازات</h2>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        اسم الموظف
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        نوع الإجازة
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        تاريخ البداية
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        تاريخ النهاية
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        عدد الأيام
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        الحالة
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        الإجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {leaveRequests.map((req) => (
                      <tr key={req.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-800">
                          {req.employeeName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800">
                          {req.type}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {req.startDate}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {req.endDate}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800">
                          {req.days}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              req.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : req.status === "approved"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {req.status === "pending"
                              ? "معلق"
                              : req.status === "approved"
                              ? "موافق عليه"
                              : "مرفوض"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {req.status === "pending" && (
                            <div className="flex space-x-2 space-x-reverse">
                              <button
                                onClick={() => handleApproveLeave(req.id)}
                                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                              >
                                موافقة
                              </button>
                              <button
                                onClick={() => handleRejectLeave(req.id)}
                                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                              >
                                رفض
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Attendance Tab */}
        {activeTab === "attendance" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">سجل الحضور</h2>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        اسم الموظف
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        التاريخ
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        وقت الدخول
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        وقت الخروج
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-bold text-gray-700">
                        الحالة
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {attendance.map((att) => (
                      <tr key={att.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-800">
                          {att.employeeName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {att.date}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {att.checkIn}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {att.checkOut}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              att.status === "present"
                                ? "bg-green-100 text-green-800"
                                : att.status === "late"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {att.status === "present"
                              ? "حاضر"
                              : att.status === "late"
                              ? "متأخر"
                              : "غائب"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === "reports" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">التقارير والإحصائيات</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <FileText className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  تقرير الحضور الشهري
                </h3>
                <p className="text-gray-600 text-sm">
                  تقرير تفصيلي عن حضور وغياب الموظفين خلال الشهر
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <Calendar className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  تقرير الإجازات
                </h3>
                <p className="text-gray-600 text-sm">
                  إحصائيات عن الإجازات المستخدمة والمتبقية لكل موظف
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <Users className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  تقرير الموظفين
                </h3>
                <p className="text-gray-600 text-sm">
                  معلومات شاملة عن جميع الموظفين والأقسام
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <TrendingUp className="w-12 h-12 text-orange-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  تقرير الأداء
                </h3>
                <p className="text-gray-600 text-sm">
                  تقييم أداء الموظفين وإحصائيات الإنتاجية
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <Clock className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  تقرير التأخيرات
                </h3>
                <p className="text-gray-600 text-sm">
                  تحليل تفصيلي لحالات التأخير والغياب
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <BarChart3 className="w-12 h-12 text-teal-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  تقارير مخصصة
                </h3>
                <p className="text-gray-600 text-sm">
                  إنشاء تقارير مخصصة حسب احتياجاتك
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-600">
            <p>© 2024 نظام أتمتة الموارد البشرية - جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
