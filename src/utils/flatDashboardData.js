// Static data for Flat Management Dashboard - No APIs, all hardcoded

// Helper to simulate delay
const delay = (ms = 800) => new Promise((resolve) => setTimeout(resolve, ms));

// Dashboard Stats (mutable for updates)
let dashboardStats = {
  totalFlats: 28,
  occupied: 21,
  vacant: 7,
  pendingMaintenance: 4,
};

// Occupancy Rate Data
export const occupancyData = [
  { name: "Occupied", value: 21, color: "#000000" },
  { name: "Vacant", value: 7, color: "#e2e8f0" },
];

// Monthly Visitor Movement (fake data)
export const visitorMovementData = [
  { month: "Jan", visitors: 45 },
  { month: "Feb", visitors: 52 },
  { month: "Mar", visitors: 48 },
  { month: "Apr", visitors: 61 },
  { month: "May", visitors: 55 },
  { month: "Jun", visitors: 67 },
];

// All Flats Data (mutable for updates)
let allFlatsData = [
  {
    id: "1",
    flatNo: "101",
    ownerName: "Rajesh Kumar",
    status: "Occupied",
    currentResident: "Amit Sharma",
    lastCheckIn: "2024-01-15T10:30:00",
    expectedCheckOut: "2024-12-31T12:00:00",
    maintenanceStatus: "Good",
  },
  {
    id: "2",
    flatNo: "102",
    ownerName: "Priya Patel",
    status: "Occupied",
    currentResident: "Sneha Desai",
    lastCheckIn: "2024-01-20T14:15:00",
    expectedCheckOut: "2024-11-30T12:00:00",
    maintenanceStatus: "Pending",
  },
  {
    id: "3",
    flatNo: "103",
    ownerName: "Vikram Singh",
    status: "Vacant",
    currentResident: null,
    lastCheckIn: "2024-01-10T09:00:00",
    expectedCheckOut: "2024-01-25T12:00:00",
    maintenanceStatus: "Good",
  },
  {
    id: "4",
    flatNo: "201",
    ownerName: "Anjali Mehta",
    status: "Occupied",
    currentResident: "Rahul Verma",
    lastCheckIn: "2024-01-18T11:20:00",
    expectedCheckOut: "2024-12-15T12:00:00",
    maintenanceStatus: "In Progress",
  },
  {
    id: "5",
    flatNo: "202",
    ownerName: "Suresh Reddy",
    status: "Occupied",
    currentResident: "Kavita Nair",
    lastCheckIn: "2024-01-22T16:45:00",
    expectedCheckOut: "2024-10-31T12:00:00",
    maintenanceStatus: "Good",
  },
  {
    id: "6",
    flatNo: "203",
    ownerName: "Meera Joshi",
    status: "Vacant",
    currentResident: null,
    lastCheckIn: "2024-01-05T08:30:00",
    expectedCheckOut: "2024-01-20T12:00:00",
    maintenanceStatus: "Pending",
  },
  {
    id: "7",
    flatNo: "301",
    ownerName: "Arjun Malhotra",
    status: "Occupied",
    currentResident: "Divya Iyer",
    lastCheckIn: "2024-01-25T13:00:00",
    expectedCheckOut: "2024-12-20T12:00:00",
    maintenanceStatus: "Good",
  },
  {
    id: "8",
    flatNo: "302",
    ownerName: "Neha Gupta",
    status: "Occupied",
    currentResident: "Rohit Kapoor",
    lastCheckIn: "2024-01-12T10:15:00",
    expectedCheckOut: "2024-11-30T12:00:00",
    maintenanceStatus: "Good",
  },
  {
    id: "9",
    flatNo: "303",
    ownerName: "Kiran Shah",
    status: "Vacant",
    currentResident: null,
    lastCheckIn: "2024-01-08T09:45:00",
    expectedCheckOut: "2024-01-22T12:00:00",
    maintenanceStatus: "In Progress",
  },
  {
    id: "10",
    flatNo: "401",
    ownerName: "Pankaj Agarwal",
    status: "Occupied",
    currentResident: "Sunita Rao",
    lastCheckIn: "2024-01-19T15:30:00",
    expectedCheckOut: "2024-12-10T12:00:00",
    maintenanceStatus: "Good",
  },
];

// Guest Management Data (mutable for updates)
let expectedGuestsToday = [
  {
    id: "g1",
    guestName: "Ravi Menon",
    flatNumber: "101",
    expectedTime: "2024-01-26T14:00:00",
    duration: "2 days",
    status: "Pending",
  },
  {
    id: "g2",
    guestName: "Lakshmi Nair",
    flatNumber: "201",
    expectedTime: "2024-01-26T16:30:00",
    duration: "1 day",
    status: "Pending",
  },
  {
    id: "g3",
    guestName: "Suresh Iyer",
    flatNumber: "302",
    expectedTime: "2024-01-26T18:00:00",
    duration: "3 days",
    status: "Approved",
  },
];

let inHouseGuests = [
  {
    id: "g4",
    guestName: "Anita Desai",
    flatNumber: "102",
    checkInTime: "2024-01-24T10:00:00",
    expectedCheckOut: "2024-01-27T12:00:00",
    duration: "3 days",
    status: "Active",
  },
  {
    id: "g5",
    guestName: "Mohan Pillai",
    flatNumber: "202",
    checkInTime: "2024-01-23T14:30:00",
    expectedCheckOut: "2024-01-26T12:00:00",
    duration: "3 days",
    status: "Active",
  },
];

let checkOutToday = [
  {
    id: "g6",
    guestName: "Deepak Nair",
    flatNumber: "301",
    checkInTime: "2024-01-21T11:00:00",
    expectedCheckOut: "2024-01-26T12:00:00",
    duration: "5 days",
    status: "Pending Checkout",
  },
];

// Maintenance Data (mutable for updates)
let maintenanceOverview = {
  totalRequests: 12,
  pending: 4,
  inProgress: 5,
  completed: 3,
};

let maintenanceRequests = [
  {
    id: "m1",
    flatNo: "101",
    issueType: "Electric",
    priority: "High",
    status: "Pending",
    assignedStaff: "Not Assigned",
    eta: "—",
    createdAt: "2024-01-25T09:00:00",
  },
  {
    id: "m2",
    flatNo: "102",
    issueType: "Plumbing",
    priority: "Medium",
    status: "In Progress",
    assignedStaff: "John Smith",
    eta: "2024-01-26T17:00:00",
    createdAt: "2024-01-24T14:30:00",
  },
  {
    id: "m3",
    flatNo: "201",
    issueType: "AC",
    priority: "High",
    status: "In Progress",
    assignedStaff: "Mike Johnson",
    eta: "2024-01-26T15:00:00",
    createdAt: "2024-01-23T10:15:00",
  },
  {
    id: "m4",
    flatNo: "202",
    issueType: "Cleaning",
    priority: "Low",
    status: "Pending",
    assignedStaff: "Not Assigned",
    eta: "—",
    createdAt: "2024-01-25T11:20:00",
  },
  {
    id: "m5",
    flatNo: "203",
    issueType: "Electric",
    priority: "Medium",
    status: "In Progress",
    assignedStaff: "David Lee",
    eta: "2024-01-26T18:00:00",
    createdAt: "2024-01-24T16:45:00",
  },
  {
    id: "m6",
    flatNo: "301",
    issueType: "Plumbing",
    priority: "High",
    status: "Completed",
    assignedStaff: "John Smith",
    eta: "2024-01-25T16:00:00",
    createdAt: "2024-01-22T08:30:00",
  },
  {
    id: "m7",
    flatNo: "302",
    issueType: "AC",
    priority: "Low",
    status: "Pending",
    assignedStaff: "Not Assigned",
    eta: "—",
    createdAt: "2024-01-25T13:10:00",
  },
  {
    id: "m8",
    flatNo: "303",
    issueType: "Cleaning",
    priority: "Medium",
    status: "In Progress",
    assignedStaff: "Sarah Wilson",
    eta: "2024-01-26T14:00:00",
    createdAt: "2024-01-24T09:20:00",
  },
  {
    id: "m9",
    flatNo: "401",
    issueType: "Electric",
    priority: "High",
    status: "In Progress",
    assignedStaff: "David Lee",
    eta: "2024-01-26T19:00:00",
    createdAt: "2024-01-23T15:30:00",
  },
  {
    id: "m10",
    flatNo: "102",
    issueType: "Plumbing",
    priority: "Low",
    status: "Completed",
    assignedStaff: "John Smith",
    eta: "2024-01-24T17:00:00",
    createdAt: "2024-01-20T10:00:00",
  },
  {
    id: "m11",
    flatNo: "201",
    issueType: "Cleaning",
    priority: "Medium",
    status: "Pending",
    assignedStaff: "Not Assigned",
    eta: "—",
    createdAt: "2024-01-25T12:00:00",
  },
  {
    id: "m12",
    flatNo: "301",
    issueType: "AC",
    priority: "High",
    status: "Completed",
    assignedStaff: "Mike Johnson",
    eta: "2024-01-23T18:00:00",
    createdAt: "2024-01-19T14:00:00",
  },
];

// Reports Data
export const monthlyOccupancyReport = [
  { month: "January", occupied: 18, vacant: 10, occupancyRate: 64.3 },
  { month: "February", occupied: 20, vacant: 8, occupancyRate: 71.4 },
  { month: "March", occupied: 19, vacant: 9, occupancyRate: 67.9 },
  { month: "April", occupied: 21, vacant: 7, occupancyRate: 75.0 },
  { month: "May", occupied: 22, vacant: 6, occupancyRate: 78.6 },
  { month: "June", occupied: 21, vacant: 7, occupancyRate: 75.0 },
];

export const maintenanceCompletionRate = {
  thisMonth: 85.5,
  lastMonth: 78.2,
  average: 81.8,
};

export const guestMovementSummary = {
  totalGuests: 156,
  thisMonth: 23,
  averageStay: "2.5 days",
  peakMonth: "May",
};

// Simulated API functions with delays
export const flatDashboardAPI = {
  getDashboardStats: async () => {
    await delay(600);
    // Load from localStorage if available
    const stored = localStorage.getItem("flatDashboard_stats");
    if (stored) {
      try {
        Object.assign(dashboardStats, JSON.parse(stored));
      } catch (e) {
        console.warn("Failed to parse stored dashboard stats");
      }
    }
    return { ...dashboardStats };
  },
  getOccupancyData: async () => {
    await delay(500);
    return occupancyData;
  },
  getVisitorMovement: async () => {
    await delay(700);
    return visitorMovementData;
  },
  getAllFlats: async () => {
    await delay(800);
    // Load from localStorage if available, otherwise use default
    const stored = localStorage.getItem("flatDashboard_flats");
    if (stored) {
      try {
        allFlatsData = JSON.parse(stored);
      } catch (e) {
        console.warn("Failed to parse stored flats data");
      }
    }
    return [...allFlatsData];
  },
  getExpectedGuests: async () => {
    await delay(600);
    const stored = localStorage.getItem("flatDashboard_expectedGuests");
    if (stored) {
      try {
        expectedGuestsToday = JSON.parse(stored);
      } catch (e) {
        console.warn("Failed to parse stored expected guests");
      }
    }
    return [...expectedGuestsToday];
  },
  getInHouseGuests: async () => {
    await delay(500);
    const stored = localStorage.getItem("flatDashboard_inHouseGuests");
    if (stored) {
      try {
        inHouseGuests = JSON.parse(stored);
      } catch (e) {
        console.warn("Failed to parse stored in-house guests");
      }
    }
    return [...inHouseGuests];
  },
  getCheckOutToday: async () => {
    await delay(400);
    const stored = localStorage.getItem("flatDashboard_checkOutToday");
    if (stored) {
      try {
        checkOutToday = JSON.parse(stored);
      } catch (e) {
        console.warn("Failed to parse stored check-out guests");
      }
    }
    return [...checkOutToday];
  },
  getMaintenanceOverview: async () => {
    await delay(600);
    // Load from localStorage if available
    const stored = localStorage.getItem("flatDashboard_maintenanceOverview");
    if (stored) {
      try {
        Object.assign(maintenanceOverview, JSON.parse(stored));
      } catch (e) {
        console.warn("Failed to parse stored maintenance overview");
      }
    }
    return { ...maintenanceOverview };
  },
  getMaintenanceRequests: async () => {
    await delay(800);
    // Load from localStorage if available
    const stored = localStorage.getItem("flatDashboard_maintenance");
    if (stored) {
      try {
        maintenanceRequests = JSON.parse(stored);
      } catch (e) {
        console.warn("Failed to parse stored maintenance data");
      }
    }
    return [...maintenanceRequests];
  },

  createMaintenanceRequest: async (request) => {
    await delay(800);
    maintenanceRequests.unshift(request);
    maintenanceOverview.totalRequests = maintenanceRequests.length;
    maintenanceOverview.pending = maintenanceRequests.filter(
      (m) => m.status === "Pending"
    ).length;
    localStorage.setItem(
      "flatDashboard_maintenance",
      JSON.stringify(maintenanceRequests)
    );
    localStorage.setItem(
      "flatDashboard_maintenanceOverview",
      JSON.stringify(maintenanceOverview)
    );
    return { success: true, request };
  },
  updateMaintenanceStatus: async (id, status) => {
    await delay(1000);
    const request = maintenanceRequests.find((m) => m.id === id);
    if (request) {
      request.status = status;
      if (
        status === "In Progress" &&
        request.assignedStaff === "Not Assigned"
      ) {
        request.assignedStaff = "John Smith";
        request.eta = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      }
      if (status === "Completed") {
        request.eta = new Date().toISOString();
      }
      // Update maintenance overview
      maintenanceOverview.pending = maintenanceRequests.filter(
        (m) => m.status === "Pending"
      ).length;
      maintenanceOverview.inProgress = maintenanceRequests.filter(
        (m) => m.status === "In Progress"
      ).length;
      maintenanceOverview.completed = maintenanceRequests.filter(
        (m) => m.status === "Completed"
      ).length;
      // Save to localStorage
      localStorage.setItem(
        "flatDashboard_maintenance",
        JSON.stringify(maintenanceRequests)
      );
      localStorage.setItem(
        "flatDashboard_maintenanceOverview",
        JSON.stringify(maintenanceOverview)
      );
    }
    return { success: true, request };
  },
  checkInGuest: async (flatNo, guestName) => {
    await delay(1200);
    const flat = allFlatsData.find((f) => f.flatNo === flatNo);
    if (flat) {
      flat.status = "Occupied";
      flat.currentResident = guestName || "Guest";
      flat.lastCheckIn = new Date().toISOString();
      // Update dashboard stats
      dashboardStats.occupied = allFlatsData.filter(
        (f) => f.status === "Occupied"
      ).length;
      dashboardStats.vacant = allFlatsData.filter(
        (f) => f.status === "Vacant"
      ).length;
      // Save to localStorage
      localStorage.setItem("flatDashboard_flats", JSON.stringify(allFlatsData));
      localStorage.setItem(
        "flatDashboard_stats",
        JSON.stringify(dashboardStats)
      );
    }
    return { success: true, message: "Guest checked in successfully" };
  },
  checkOutGuest: async (flatNo, guestName) => {
    await delay(1200);
    const flat = allFlatsData.find((f) => f.flatNo === flatNo);
    if (flat) {
      flat.status = "Vacant";
      flat.currentResident = null;
      flat.expectedCheckOut = null;
      // Update dashboard stats
      dashboardStats.occupied = allFlatsData.filter(
        (f) => f.status === "Occupied"
      ).length;
      dashboardStats.vacant = allFlatsData.filter(
        (f) => f.status === "Vacant"
      ).length;
      // Save to localStorage
      localStorage.setItem("flatDashboard_flats", JSON.stringify(allFlatsData));
      localStorage.setItem(
        "flatDashboard_stats",
        JSON.stringify(dashboardStats)
      );
    }
    return { success: true, message: "Guest checked out successfully" };
  },
  approveGuestEntry: async (id) => {
    await delay(1000);
    const guest = expectedGuestsToday.find((g) => g.id === id);
    if (guest) {
      guest.status = "Approved";
      // Move to in-house guests
      const inHouseGuest = {
        ...guest,
        checkInTime: new Date().toISOString(),
        status: "Active",
      };
      inHouseGuests.push(inHouseGuest);
      expectedGuestsToday = expectedGuestsToday.filter((g) => g.id !== id);
      // Save to localStorage
      localStorage.setItem(
        "flatDashboard_expectedGuests",
        JSON.stringify(expectedGuestsToday)
      );
      localStorage.setItem(
        "flatDashboard_inHouseGuests",
        JSON.stringify(inHouseGuests)
      );
    }
    return { success: true, message: "Guest entry approved" };
  },
  markGuestExit: async (id) => {
    await delay(1000);
    // Remove from in-house or check-out today
    const inHouseIndex = inHouseGuests.findIndex((g) => g.id === id);
    const checkOutIndex = checkOutToday.findIndex((g) => g.id === id);

    if (inHouseIndex !== -1) {
      inHouseGuests.splice(inHouseIndex, 1);
      localStorage.setItem(
        "flatDashboard_inHouseGuests",
        JSON.stringify(inHouseGuests)
      );
    }
    if (checkOutIndex !== -1) {
      checkOutToday.splice(checkOutIndex, 1);
      localStorage.setItem(
        "flatDashboard_checkOutToday",
        JSON.stringify(checkOutToday)
      );
    }
    return { success: true, message: "Guest exit marked" };
  },
  getMonthlyOccupancyReport: async () => {
    await delay(700);
    return monthlyOccupancyReport;
  },
  getMaintenanceCompletionRate: async () => {
    await delay(500);
    return maintenanceCompletionRate;
  },
  getGuestMovementSummary: async () => {
    await delay(600);
    return guestMovementSummary;
  },
};
