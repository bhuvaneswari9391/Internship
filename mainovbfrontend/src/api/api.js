import axios from 'axios'
import { getToken } from '../utils/auth'

export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8081'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

/* ================= AUTH ================= */
function parseLoginResponse(text) {
  const key = 'Successful login'
  const idx = text.indexOf(key)
  if (idx === -1) throw new Error(text || 'Login failed')
  const role = text.substring(0, idx).trim()
  const token = text.substring(idx + key.length).trim()
  return { token, role }
}

export async function registerUser(payload) {
  const { data } = await api.post('/vehicle/register', payload)
  return data
}

export async function loginUser({ userId, password }) {
  const { data } = await api.post('/vehicle/login', { userId, password })
  const { token, role } = parseLoginResponse(String(data))
  return { token, role }
}

export async function validateToken(token) {
  const { data } = await api.get(`/vehicle/validateToken`, {
    params: { Authorization: token }
  })
  return data
}

/* ================= ALL USERS ================= */
export async function getAllVehicles() {
  const { data } = await api.get('/vehicle/users/all')
  return data
}
export async function searchVehicles(params) {
  const { data } = await api.get('/vehicle/users/search', { params })
  return data
}
export async function getVehicleById(vehicleId) {
  const { data } = await api.get(`/vehicle/users/${vehicleId}`)
  return data
}
export async function getLocations() {
  const { data } = await api.get('/vehicle/users/locations')
  return data
}
export async function getVehiclesByLocation(location) {
  const { data } = await api.get('/vehicle/users/vehicles', { params: { location } })
  return data
}
export async function getBranchByLocation(location) {
  const { data } = await api.get(`/vehicle/users/branch/${encodeURIComponent(location)}`)
  return data
}

/* ================= CUSTOMER ================= */
export async function addCustomerDetails(dto) {
  const { data } = await api.post('/customer/addCustomer', dto)
  return data
}
export async function createBooking(dto) {
  const { data } = await api.post('/customer/createBooking', dto)
  return data
}
export async function getMyBookings(customerId) {
  const { data } = await api.get('/customer/my-bookings', { params: { customerId } })
  return data
}
export async function hasCustomerProfile(customerId) {
  const { data } = await api.get('/customer/has-profile', { params: { customerId } });
  return data; // true/false
}
/* ================= CUSTOMER ================= */
export async function getCustomerProfile(customerId) {
  const { data } = await api.get('/customer/profile', { params: { customerId } })
  return data
}

/* ================= ADMIN ================= */
export async function getPendingUsers() {
  const { data } = await api.get('/admin/account-approval/pending-users')
  return data
}
export async function getAllUsers() {
  const { data } = await api.get('/admin/account-approval/users/all')
  return data
}
export async function updateUserStatus(userId, status) {
  const { data } = await api.put(`/admin/account-approval/approve-user/${userId}`, null, { params: { status } })
  return data
}
export async function addVehicleWithImage(formData) {
  const { data } = await api.post('/admin/vehicle/add-with-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}
export async function editVehicle(vehicleId, formData) {
  const { data } = await api.put(`/admin/vehicle/edit/${vehicleId}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}
export async function deleteVehicle(vehicleId) {
  const { data } = await api.delete(`/admin/vehicle/delete/${vehicleId}`)
  return data
}
export async function adminGetAllVehicles() {
  const { data } = await api.get('/admin/vehicle/all')
  return data
}
export async function getPendingVehicleRequests() {
  const { data } = await api.get('/admin/vehicle-requests/pending')
  return data
}
export async function getAllVehicleRequests() {
  const { data } = await api.get('/admin/vehicle-requests/all')
  return data
}
export async function getVehicleRequestsByBranchAdmin(branchAdminId) {
  const { data } = await api.get(`/admin/vehicle-requests/${branchAdminId}`)
  return data
}
export async function processVehicleRequest(requestId, approvedQuantity, status) {
  const { data } = await api.put(`/admin/vehicle-requests/request/${requestId}`, null, {
    params: { approvedQuantity, status }
  })
  return data
}
export async function getAllStocks() {
  const { data } = await api.get('/admin/branch-stock/all')
  return data
}
export async function getStocksByBranch(branchAdminId) {
  const { data } = await api.get(`/admin/branch-stock/branch/${branchAdminId}`)
  return data
}
export async function getStocksByVehicle(vehicleId) {
  const { data } = await api.get(`/admin/branch-stock/vehicle/${vehicleId}`)
  return data
}

/* ================= BRANCH ADMIN ================= */
export async function addBranchAdminDetails(dto) {
  const { data } = await api.post('/badmin/addBranchAdmin', dto)
  return data
}
export async function requestVehicle(dto) {
  const { data } = await api.post('/badmin/request-vehicle', dto)
  return data
}
export async function viewRequests(branchAdminId) {
  const { data } = await api.get(`/badmin/request-vehicle/${branchAdminId}`)
  return data
}
export async function getBookingsByBranch(branchAdminId) {
  const { data } = await api.get(`/badmin/branch/${branchAdminId}`)
  return data
}
export async function updateBookingStatus(bookingId, status) {
  const { data } = await api.put(`/badmin/updateStatus/${bookingId}`, null, { params: { status } })
  return data
}

export async function getBookingsByLocation(location) {
  const { data } = await api.get('/badmin/bookings-by-location', { params: { location } })
  return data
}

export async function hasBadminProfile(branchAdminId) {
  const { data } = await api.get('/badmin/has-profile', { params: { branchAdminId } });
  return data; // true/false
}

export async function getBadminProfile(branchAdminId) {
  const { data } = await api.get('/badmin/profile', { params: { branchAdminId } });
  return data;
}

/* ================= VEHICLE REQUESTS (NEW) ================= */

// Branch admin requesting vehicles from Admin


// Branch admin viewing their own requests
export async function getVehicleRequestsByBranch(branchAdminId) {
  const { data } = await api.get(`/badmin/request-vehicle/${branchAdminId}`)
  return data
}

export const getVehiclesByBranchAdmin = async (branchAdminId) => {
  try {
    const response = await api.get(`/badmin/request-vehicle/${branchAdminId}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return response.data;
  } catch (err) {
    console.error("Error fetching branch vehicles:", err);
    throw err;
  }
};

export async function requestVehicleFromAdmin(branchAdminId, vehicleId, quantity = 1) {
  const { data } = await api.post('/badmin/request-vehicle', {
    branchAdminId,
    vehicleId,
    quantity
  })
  return data
}

export const getBranchAdminStock = (branchAdminId) => {
  return api.get(`/admin/badmin/branch-stock/branch/${branchAdminId}`);
};
