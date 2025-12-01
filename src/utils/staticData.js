// Static mock data for all API endpoints - Simplified for Flats Only

// Helper to simulate delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock users - Only ADMIN, FLAT_OWNER, and CITIZEN (flat rental/tenant)
const mockUsers = {
  admin: {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    role: "ADMIN",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  flatOwner: {
    id: "2",
    name: "Flat Owner",
    email: "flatowner@example.com",
    role: "FLAT_OWNER",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  citizen: {
    id: "3",
    name: "Flat Tenant",
    email: "tenant@example.com",
    role: "CITIZEN",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
};

// Mock tenant users (defined before mockComplaints to avoid reference errors)
const mockTenantUsers = [
  {
    id: "tenant-user-1",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 9876543210",
    role: "CITIZEN",
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tenant-user-2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+91 9876543211",
    role: "CITIZEN",
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tenant-user-3",
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    phone: "+91 9876543212",
    role: "CITIZEN",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock complaints
const mockComplaints = [
  {
    id: "1",
    _id: "1",
    title: "Water Leakage Issue",
    description: "There is a water leakage in the bathroom",
    category: "MAINTENANCE",
    status: "OPEN",
    priority: "MEDIUM",
    flatId: "1",
    flat: { id: "1", number: "101", building: "A", floor: 1, type: "2BHK" },
    property: {
      id: "1",
      propertyId: "1",
      buildingName: "Building A",
      flatNumber: "101",
      number: "101",
      building: "A",
    },
    tenant: mockTenantUsers[0],
    createdBy: mockUsers.citizen.id,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
  },
  {
    id: "2",
    _id: "2",
    title: "Power Outage",
    description: "No electricity in flat 102",
    category: "ELECTRICAL",
    status: "IN_PROGRESS",
    priority: "HIGH",
    flatId: "2",
    flat: { id: "2", number: "102", building: "A", floor: 1, type: "3BHK" },
    property: {
      id: "2",
      propertyId: "2",
      buildingName: "Building A",
      flatNumber: "102",
      number: "102",
      building: "A",
    },
    tenant: mockTenantUsers[1],
    createdBy: mockUsers.citizen.id,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [
      {
        id: "1",
        _id: "1",
        message: "Working on it",
        createdBy: mockUsers.admin.id,
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: "3",
    _id: "3",
    title: "Garbage Collection",
    description: "Garbage not being collected regularly",
    category: "SANITATION",
    status: "RESOLVED",
    priority: "LOW",
    flatId: "3",
    flat: { id: "3", number: "201", building: "A", floor: 2, type: "2BHK" },
    property: {
      id: "3",
      propertyId: "3",
      buildingName: "Building A",
      flatNumber: "201",
      number: "201",
      building: "A",
    },
    tenant: mockTenantUsers[2],
    createdBy: mockUsers.citizen.id,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    comments: [],
  },
];

// Mock flats
const mockFlats = [
  {
    id: "1",
    number: "101",
    building: "A",
    floor: 1,
    type: "2BHK",
    status: "OCCUPIED",
  },
  {
    id: "2",
    number: "102",
    building: "A",
    floor: 1,
    type: "3BHK",
    status: "OCCUPIED",
  },
  {
    id: "3",
    number: "201",
    building: "A",
    floor: 2,
    type: "2BHK",
    status: "OCCUPIED",
  },
  {
    id: "4",
    number: "202",
    building: "B",
    floor: 2,
    type: "3BHK",
    status: "VACANT",
  },
  {
    id: "5",
    number: "301",
    building: "B",
    floor: 3,
    type: "2BHK",
    status: "VACANT",
  },
];

// Mock flat assignments
const mockFlatAssignments = [
  {
    id: "1",
    flatId: "1",
    userId: mockUsers.citizen.id,
    flat: mockFlats[0],
    user: mockUsers.citizen,
    assignedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock tenants (flat tenants)
const mockTenants = [
  {
    id: "tenant-1",
    _id: "tenant-1",
    tenantUserId: "tenant-user-1",
    tenantUser: mockTenantUsers[0],
    flatId: "1",
    flat: mockFlats[0],
    rentAmount: 15000,
    rentDueDate: 5,
    leaseStartDate: new Date(
      Date.now() - 90 * 24 * 60 * 60 * 1000
    ).toISOString(),
    leaseEndDate: new Date(
      Date.now() + 275 * 24 * 60 * 60 * 1000
    ).toISOString(),
    contactPhone: "+91 9876543210",
    contactEmail: "john.doe@example.com",
    notes: "Long-term tenant, very reliable",
    roomType: "AC",
    foodIncluded: true,
    roomNumber: "101-A",
    sharing: 2,
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "tenant-2",
    _id: "tenant-2",
    tenantUserId: "tenant-user-2",
    tenantUser: mockTenantUsers[1],
    flatId: "1",
    flat: mockFlats[0],
    rentAmount: 12000,
    rentDueDate: 10,
    leaseStartDate: new Date(
      Date.now() - 60 * 24 * 60 * 60 * 1000
    ).toISOString(),
    leaseEndDate: new Date(
      Date.now() + 305 * 24 * 60 * 60 * 1000
    ).toISOString(),
    contactPhone: "+91 9876543211",
    contactEmail: "jane.smith@example.com",
    notes: "Student tenant",
    roomType: "NON_AC",
    foodIncluded: false,
    roomNumber: "101-B",
    sharing: 1,
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock announcements
const mockAnnouncements = [
  {
    id: "1",
    title: "Maintenance Schedule",
    content: "Scheduled maintenance on Saturday from 9 AM to 5 PM",
    priority: "HIGH",
    targetAudience: "ALL",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    title: "Community Meeting",
    content:
      "Monthly community meeting this Sunday at 10 AM in the community hall",
    priority: "MEDIUM",
    targetAudience: "ALL",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock events
const mockEvents = [
  {
    id: "1",
    title: "Annual Community Festival",
    description:
      "Join us for the annual community festival with food, games, and entertainment",
    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Community Hall",
    category: "FESTIVAL",
    status: "UPCOMING",
    createdAt: new Date().toISOString(),
    participants: 25,
    maxParticipants: 100,
  },
  {
    id: "2",
    title: "Yoga Session",
    description: "Morning yoga session in the park",
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Community Park",
    category: "FITNESS",
    status: "UPCOMING",
    createdAt: new Date().toISOString(),
    participants: 15,
    maxParticipants: 30,
  },
];

// Mock billing invoices (maintenance invoices)
const currentDate = new Date();
const currentMonth = currentDate.getMonth() + 1;
const currentYear = currentDate.getFullYear();

const mockInvoices = [
  {
    _id: "1",
    id: "1",
    invoiceNumber: "INV-2024-001",
    amount: 5000,
    totalPaid: 0,
    outstanding: 5000,
    status: "PENDING",
    month: currentMonth,
    year: currentYear,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    flatId: "1",
    flat: "1",
    flatDetails: mockFlats[0],
    items: [
      { description: "Maintenance Fee", amount: 3000 },
      { description: "Water Charges", amount: 1000 },
      { description: "Electricity", amount: 1000 },
    ],
    payments: [],
  },
  {
    _id: "2",
    id: "2",
    invoiceNumber: "INV-2024-002",
    amount: 3500,
    totalPaid: 3500,
    outstanding: 0,
    status: "PAID",
    month: currentMonth - 1 || 12,
    year: currentMonth === 1 ? currentYear - 1 : currentYear,
    dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    paidAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    flatId: "1",
    flat: "1",
    flatDetails: mockFlats[0],
    items: [
      { description: "Maintenance Fee", amount: 2500 },
      { description: "Water Charges", amount: 1000 },
    ],
    payments: [
      {
        _id: "pay-1",
        amount: 3500,
        method: "Online",
        reference: "TXN123456",
        paidAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        paidByUser: { name: "User", email: "user@example.com" },
      },
    ],
  },
  {
    _id: "3",
    id: "3",
    invoiceNumber: "INV-2024-003",
    amount: 6000,
    totalPaid: 3000,
    outstanding: 3000,
    status: "PARTIALLY_PAID",
    month: currentMonth - 2 || (currentMonth === 2 ? 12 : currentMonth + 10),
    year: currentMonth <= 2 ? currentYear - 1 : currentYear,
    dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    flatId: "1",
    flat: "1",
    flatDetails: mockFlats[0],
    items: [
      { description: "Maintenance Fee", amount: 4000 },
      { description: "Water Charges", amount: 1000 },
      { description: "Electricity", amount: 1000 },
    ],
    payments: [
      {
        _id: "pay-2",
        amount: 3000,
        method: "Cash",
        reference: "CASH001",
        paidAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        paidByUser: { name: "Admin", email: "admin@example.com" },
      },
    ],
  },
];

// Mock notifications
const mockNotifications = [
  {
    id: "1",
    title: "New Complaint",
    message: "A new complaint has been assigned to you",
    type: "COMPLAINT",
    read: false,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    title: "Payment Reminder",
    message: "Your rent payment is due in 3 days",
    type: "PAYMENT",
    read: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    title: "Event Reminder",
    message: "Community meeting tomorrow",
    type: "EVENT",
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock documents - Always available for static mode
const mockDocuments = {
  documents: [
    {
      type: "ekyc",
      name: "eKYC Verification Document",
      available: true,
      generatedAt: new Date(
        Date.now() - 30 * 24 * 60 * 60 * 1000
      ).toISOString(),
    },
    {
      type: "agreement",
      name: "Rental Agreement",
      available: true,
      generatedAt: new Date(
        Date.now() - 25 * 24 * 60 * 60 * 1000
      ).toISOString(),
    },
  ],
  ekyc: {
    status: "VERIFIED",
    verifiedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  agreement: {
    status: "SIGNED",
    signedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
};

// Mock dashboard summaries
const mockDashboardSummary = {
  stats: {
    totalComplaints: 15,
    openComplaints: 5,
    resolvedComplaints: 10,
    totalUsers: 50,
    activeUsers: 45,
    totalFlats: 5,
    occupiedFlats: 3,
    vacantFlats: 2,
    totalRevenue: 500000,
    monthlyRevenue: 50000,
    activeAnnouncements: 2,
    upcomingEvents: 2,
    rentPaymentsPaid: 0,
    rentPaymentsPending: 0,
    rentPaymentsTotalReceived: 0,
    rentPaymentsTotalPending: 0,
  },
  charts: {
    complaintsByStatus: [
      { status: "OPEN", count: 5 },
      { status: "IN_PROGRESS", count: 3 },
      { status: "RESOLVED", count: 10 },
    ],
    complaintsByCategory: [
      { category: "MAINTENANCE", count: 8 },
      { category: "ELECTRICAL", count: 4 },
      { category: "SANITATION", count: 3 },
    ],
  },
};

// Export static data getters
export const staticData = {
  // Auth
  login: async (email, password) => {
    await delay();
    const user = Object.values(mockUsers).find((u) => u.email === email);
    if (user && password === "password") {
      return {
        user,
        token: `mock-token-${user.id}`,
      };
    }
    throw new Error("Invalid credentials");
  },

  register: async (name, email, password) => {
    await delay();
    return {
      user: { id: "new", name, email, role: "CITIZEN" },
      token: "mock-token-new",
    };
  },

  getMe: async () => {
    await delay(300);
    // Return default user (can be changed via localStorage)
    const storedUser = localStorage.getItem("staticUser");
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    return mockUsers.citizen;
  },

  // Complaints
  getMyComplaints: async () => {
    await delay();
    return mockComplaints;
  },

  getComplaint: async (id) => {
    await delay();
    const complaint =
      mockComplaints.find((c) => c.id === id || c._id === id) ||
      mockComplaints[0];
    // Ensure comments array exists
    if (!complaint.comments) {
      complaint.comments = [];
    }
    return complaint;
  },

  createComplaint: async (title, description, category, flatId) => {
    await delay();
    const flat = mockFlats.find((f) => f.id === flatId) || mockFlats[0];
    const newComplaint = {
      id: String(mockComplaints.length + 1),
      title,
      description,
      category,
      status: "OPEN",
      priority: "MEDIUM",
      flatId,
      flat,
      createdBy: mockUsers.citizen.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      comments: [],
    };
    mockComplaints.unshift(newComplaint);
    return newComplaint;
  },

  getOfficerComplaints: async () => {
    await delay();
    return mockComplaints;
  },

  updateComplaintStatus: async (id, status) => {
    await delay();
    const complaint = mockComplaints.find((c) => c.id === id || c._id === id);
    if (complaint) {
      complaint.status = status;
      complaint.updatedAt = new Date().toISOString();
    }
    return complaint || mockComplaints[0];
  },

  addOwnerComplaintComment: async (id, message) => {
    await delay();
    const complaint = mockComplaints.find((c) => c.id === id || c._id === id);
    if (complaint) {
      if (!complaint.comments) {
        complaint.comments = [];
      }
      const newComment = {
        id: `comment-${Date.now()}`,
        _id: `comment-${Date.now()}`,
        message,
        createdBy: "owner",
        createdAt: new Date().toISOString(),
      };
      complaint.comments.push(newComment);
      complaint.updatedAt = new Date().toISOString();
      return newComment;
    }
    return {
      id: "new-comment",
      message,
      createdAt: new Date().toISOString(),
    };
  },

  // Flats
  getMyFlats: async () => {
    await delay();
    return mockFlats;
  },

  getAdminFlats: async () => {
    await delay();
    return { flats: mockFlats, total: mockFlats.length };
  },

  // Flat Assignments
  getFlatAssignments: async () => {
    await delay();
    return {
      assignments: mockFlatAssignments,
      total: mockFlatAssignments.length,
    };
  },

  createFlatAssignment: async (payload) => {
    await delay();
    const flat = mockFlats.find((f) => f.id === payload.flatId) || mockFlats[0];
    const user = mockUsers.citizen;
    const newAssignment = {
      id: String(mockFlatAssignments.length + 1),
      ...payload,
      flat,
      user,
      assignedAt: new Date().toISOString(),
    };
    mockFlatAssignments.push(newAssignment);
    return newAssignment;
  },

  deleteFlatAssignment: async (id) => {
    await delay();
    const index = mockFlatAssignments.findIndex((a) => a.id === id);
    if (index > -1) {
      mockFlatAssignments.splice(index, 1);
    }
    return { success: true };
  },

  // Announcements - Only create/publish, no update/delete
  getAnnouncements: async () => {
    await delay();
    return mockAnnouncements;
  },

  getAdminAnnouncements: async () => {
    await delay();
    return {
      announcements: mockAnnouncements,
      total: mockAnnouncements.length,
    };
  },

  createAnnouncement: async (payload) => {
    await delay();
    const newAnnouncement = {
      id: String(mockAnnouncements.length + 1),
      ...payload,
      createdAt: new Date().toISOString(),
      expiresAt:
        payload.expiresAt ||
        new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
    mockAnnouncements.unshift(newAnnouncement);
    return newAnnouncement;
  },

  // Events - Only create/publish, no update/delete
  getEvents: async () => {
    await delay();
    return mockEvents;
  },

  getAdminEvents: async () => {
    await delay();
    return { events: mockEvents, total: mockEvents.length };
  },

  createEvent: async (payload) => {
    await delay();
    const newEvent = {
      id: String(mockEvents.length + 1),
      ...payload,
      status: "UPCOMING",
      participants: 0,
      createdAt: new Date().toISOString(),
    };
    mockEvents.unshift(newEvent);
    return newEvent;
  },

  // Billing/Rent Payments
  getMyBillingInvoices: async (params = {}) => {
    await delay();
    let filtered = [...mockInvoices];

    // Filter by status
    if (params.status) {
      filtered = filtered.filter((inv) => inv.status === params.status);
    }

    // Filter by month
    if (params.month) {
      filtered = filtered.filter((inv) => inv.month === Number(params.month));
    }

    // Filter by year
    if (params.year) {
      filtered = filtered.filter((inv) => inv.year === Number(params.year));
    }

    const page = params.page || 1;
    const pageSize = params.pageSize || 20;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginated = filtered.slice(start, end);

    return {
      items: paginated,
      total: filtered.length,
      page: page,
      pageSize: pageSize,
    };
  },

  getMyBillingInvoice: async (id) => {
    await delay();
    const invoice =
      mockInvoices.find((inv) => inv.id === id || inv._id === id) ||
      mockInvoices[0];
    return {
      invoice,
      payments: invoice.payments || [],
      totalPaid: invoice.totalPaid || 0,
      outstanding: invoice.outstanding || invoice.amount,
    };
  },

  // Rent Payment - Static success message
  createInvoicePaymentOrder: async (id, payload = {}) => {
    await delay(1000); // Simulate payment processing
    const invoice =
      mockInvoices.find((inv) => inv.id === id || inv._id === id) ||
      mockInvoices[0];
    return {
      orderId: "mock-order-123",
      invoiceId: invoice._id || invoice.id,
      amount: invoice.outstanding || invoice.amount,
      amountInPaise: (invoice.outstanding || invoice.amount) * 100,
      currency: "INR",
      key: "mock-key",
      razorpayKeyId: "rzp_test_mock_key",
    };
  },

  verifyInvoicePayment: async (payload) => {
    await delay(1500); // Simulate payment verification
    // Find invoice by ID from payload or use first pending invoice
    const invoiceId =
      payload.invoiceId ||
      mockInvoices.find((inv) => inv.status === "PENDING")?._id ||
      mockInvoices[0]._id;
    const invoice =
      mockInvoices.find(
        (inv) => inv.id === invoiceId || inv._id === invoiceId
      ) || mockInvoices[0];

    if (invoice) {
      const paymentAmount = invoice.outstanding || invoice.amount;
      invoice.totalPaid = (invoice.totalPaid || 0) + paymentAmount;
      invoice.outstanding = Math.max(
        0,
        (invoice.outstanding || invoice.amount) - paymentAmount
      );

      if (invoice.outstanding === 0) {
        invoice.status = "PAID";
        invoice.paidAt = new Date().toISOString();
      } else if (invoice.totalPaid > 0) {
        invoice.status = "PARTIALLY_PAID";
      }

      // Add payment record
      if (!invoice.payments) {
        invoice.payments = [];
      }
      invoice.payments.push({
        _id: `pay-${Date.now()}`,
        amount: paymentAmount,
        method: "Online",
        reference: payload.razorpayPaymentId || "TXN" + Date.now(),
        paidAt: new Date().toISOString(),
        paidByUser: { name: "User", email: "user@example.com" },
      });
    }
    return {
      success: true,
      message: "Payment done",
      invoice: invoice,
    };
  },

  // Dashboard
  getAdminDashboardSummary: async () => {
    await delay();
    // Return the full structure with stats and charts
    return mockDashboardSummary;
  },

  getOfficerSummary: async () => {
    await delay();
    return {
      assignedComplaints: 8,
      openComplaints: 3,
      inProgressComplaints: 4,
      resolvedComplaints: 1,
    };
  },

  // Admin Users
  getAdminUsers: async () => {
    await delay();
    return {
      users: Object.values(mockUsers),
      total: Object.keys(mockUsers).length,
    };
  },

  // Owner Dashboard
  getOwnerDashboard: async () => {
    await delay();
    // Calculate complaint summary from mock complaints
    const totalComplaints = mockComplaints.length;
    const open = mockComplaints.filter((c) => c.status === "OPEN").length;
    const inProgress = mockComplaints.filter(
      (c) => c.status === "IN_PROGRESS"
    ).length;
    const resolved = mockComplaints.filter(
      (c) => c.status === "RESOLVED"
    ).length;
    const closed = mockComplaints.filter((c) => c.status === "CLOSED").length;

    // Group by category
    const byCategory = mockComplaints.reduce((acc, complaint) => {
      const category = complaint.category || "OTHER";
      const existing = acc.find((item) => item.category === category);
      if (existing) {
        existing.count++;
      } else {
        acc.push({ category, count: 1 });
      }
      return acc;
    }, []);

    // Group by property (flat)
    const byProperty = mockComplaints.reduce((acc, complaint) => {
      const flat = complaint.flat || {};
      const flatId = flat.id || "unknown";
      const flatName =
        flat.building && flat.number
          ? `${flat.building} ${flat.number}`
          : `Flat ${flatId}`;

      const existing = acc.find((item) => item.propertyId === flatId);
      if (existing) {
        existing.totalComplaints++;
        if (complaint.status === "OPEN") existing.open++;
      } else {
        acc.push({
          propertyId: flatId,
          propertyName: flatName,
          totalComplaints: 1,
          open: complaint.status === "OPEN" ? 1 : 0,
        });
      }
      return acc;
    }, []);

    // Get recent complaints (last 5)
    const recentComplaints = mockComplaints.slice(0, 5).map((c) => ({
      id: c.id,
      title: c.title,
      category: c.category,
      status: c.status,
    }));

    return {
      summary: {
        totalComplaints,
        open,
        inProgress,
        resolved,
        closed,
      },
      byCategory,
      byProperty:
        byProperty.length > 0
          ? byProperty
          : [
              {
                propertyId: "1",
                propertyName: "Building A 101",
                totalComplaints: totalComplaints,
                open: open,
              },
            ],
      recentComplaints,
      incomeSummary: null, // Only for PG owners
    };
  },

  getOwnerComplaints: async (params = {}) => {
    await delay();
    let filtered = [...mockComplaints];

    // Filter by status
    if (params.status && params.status !== "ALL") {
      filtered = filtered.filter((c) => c.status === params.status);
    }

    // Filter by category
    if (params.category && params.category !== "ALL") {
      filtered = filtered.filter((c) => c.category === params.category);
    }

    // Filter by propertyId
    if (params.propertyId && params.propertyId !== "ALL") {
      filtered = filtered.filter(
        (c) =>
          c.flat?.id === params.propertyId || c.flatId === params.propertyId
      );
    }

    // Filter by search
    if (params.search) {
      const searchLower = params.search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.title?.toLowerCase().includes(searchLower) ||
          c.description?.toLowerCase().includes(searchLower)
      );
    }

    return {
      items: filtered,
      total: filtered.length,
    };
  },

  // Notifications
  getNotifications: async () => {
    await delay();
    return {
      notifications: mockNotifications,
      total: mockNotifications.length,
    };
  },

  // Documents - Always return available documents
  getMyDocuments: async () => {
    await delay();
    return {
      documents: mockDocuments.documents || [
        {
          type: "ekyc",
          name: "eKYC Verification Document",
          available: true,
          generatedAt: new Date(
            Date.now() - 30 * 24 * 60 * 60 * 1000
          ).toISOString(),
        },
        {
          type: "agreement",
          name: "Rental Agreement",
          available: true,
          generatedAt: new Date(
            Date.now() - 25 * 24 * 60 * 60 * 1000
          ).toISOString(),
        },
      ],
      user: mockUsers.citizen,
    };
  },

  // Tenant Management
  getTenantUsers: async () => {
    await delay();
    return {
      users: mockTenantUsers,
      total: mockTenantUsers.length,
    };
  },

  createTenantUser: async (payload) => {
    await delay();
    const newUser = {
      id: `tenant-user-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone || "",
      role: "CITIZEN",
      createdAt: new Date().toISOString(),
    };
    mockTenantUsers.push(newUser);
    return {
      user: newUser,
      temporaryPassword: payload.password || "TempPass123",
    };
  },

  getTenantForFlat: async (flatId, filters = {}) => {
    await delay();
    // Convert flatId to string for comparison
    const flatIdStr = String(flatId);
    let filtered = mockTenants.filter(
      (t) =>
        String(t.flatId) === flatIdStr ||
        String(t.flat?.id) === flatIdStr ||
        String(t.flat) === flatIdStr
    );

    // Apply filters
    if (filters.roomType && filters.roomType !== "ALL") {
      filtered = filtered.filter((t) => t.roomType === filters.roomType);
    }
    if (filters.foodIncluded !== undefined && filters.foodIncluded !== "ALL") {
      const foodIncluded =
        filters.foodIncluded === "true" || filters.foodIncluded === true;
      filtered = filtered.filter((t) => t.foodIncluded === foodIncluded);
    }

    // Return array directly for compatibility
    return filtered;
  },

  createTenant: async (payload) => {
    await delay();
    const tenantUser =
      mockTenantUsers.find((u) => u.id === payload.tenantUserId) ||
      mockTenantUsers[0];
    const flat = mockFlats.find((f) => f.id === payload.flatId) || mockFlats[0];

    const newTenant = {
      id: `tenant-${Date.now()}`,
      _id: `tenant-${Date.now()}`,
      tenantUserId: payload.tenantUserId,
      tenantUser: tenantUser,
      flatId: payload.flatId,
      flat: flat,
      rentAmount: payload.rentAmount || 0,
      rentDueDate: payload.rentDueDate || 1,
      leaseStartDate: payload.leaseStartDate || new Date().toISOString(),
      leaseEndDate: payload.leaseEndDate || null,
      contactPhone: payload.contactPhone || tenantUser.phone || "",
      contactEmail: payload.contactEmail || tenantUser.email || "",
      notes: payload.notes || "",
      roomType: payload.roomType || "NON_AC",
      foodIncluded: payload.foodIncluded || false,
      roomNumber: payload.roomNumber || "",
      sharing: payload.sharing || 1,
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
    };
    mockTenants.push(newTenant);
    return newTenant;
  },

  updateTenant: async (tenantId, payload) => {
    await delay();
    const tenant = mockTenants.find(
      (t) => t.id === tenantId || t._id === tenantId
    );
    if (tenant) {
      Object.assign(tenant, payload, {
        updatedAt: new Date().toISOString(),
      });
    }
    return tenant || mockTenants[0];
  },

  removeTenant: async (tenantId) => {
    await delay();
    const index = mockTenants.findIndex(
      (t) => t.id === tenantId || t._id === tenantId
    );
    if (index > -1) {
      mockTenants.splice(index, 1);
    }
    return { success: true };
  },

  sendRentReminder: async (tenantId) => {
    await delay();
    return { success: true, message: "Reminder sent successfully" };
  },

  // Default response for any other endpoint
  default: async () => {
    await delay();
    return { message: "Static data response" };
  },
};
