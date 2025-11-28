// AdminDashboard.jsx
import { useState, useEffect } from 'react';
import { User, Hotel, Settings, LogOut, Calendar, FileText, Home, Plus, Edit2, Trash2, CreditCard } from 'lucide-react';
import axios from 'axios';
import config from '../../config';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users'); // default to users management
  const [users, setUsers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [payments, setPayments] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  // generic modal / form states
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ username: '', email: '', password: '', phoneNumber: '', role: 'USER' });

  const [showRoomForm, setShowRoomForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [roomForm, setRoomForm] = useState({ roomType: '', roomNumber: '', bedType: '', price: '', availability: 'Available', location: '' });

  const [showReservationForm, setShowReservationForm] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [reservationForm, setReservationForm] = useState({ customerName: '', roomType: '', checkInDate: '', checkOutDate: '', totalPrice: 0 });

  const baseURL = config.baseURL;
  const navigate = useNavigate();

  // ---------- Fetch all data ----------
  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setIsLoading(true);
    try {
      const [usersRes, roomsRes, reservationsRes, paymentsRes] = await Promise.all([
        axios.get(`${baseURL}/api/user/all`),
        axios.get(`${baseURL}/api/rooms/all`),
        axios.get(`${baseURL}/api/reservations/all`),
        axios.get(`${baseURL}/api/payments/all`)
      ]);

      setUsers(usersRes.data || []);
      setRooms(roomsRes.data || []);
      setReservations(reservationsRes.data || []);
      setPayments(paymentsRes.data || []);
    } catch (err) {
      console.error('Error fetching admin data:', err);
      alert('Failed to fetch admin data. Check console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  // ---------- USERS CRUD ----------
  const openAddUser = () => {
    setEditingUser(null);
    setUserForm({ username: '', email: '', password: '', phoneNumber: '', role: 'USER' });
    setShowUserForm(true);
  };

  const openEditUser = (user) => {
    setEditingUser(user);
    setUserForm({ ...user, password: '' }); // blank password by default
    setShowUserForm(true);
  };

  const saveUser = async () => {
    try {
      if (editingUser) {
        // PUT /api/user/update expects a full user object as per your controller
        const resp = await axios.put(`${baseURL}/api/user/update`, { ...editingUser, ...userForm });
        // update list
        const updated = resp.data;
        setUsers(users.map(u => (u.id === updated.id ? updated : u)));
        alert('User updated');
      } else {
        const resp = await axios.post(`${baseURL}/api/user/add`, userForm);
        setUsers(prev => [resp.data, ...prev]);
        alert('User added');
      }
      setShowUserForm(false);
    } catch (err) {
      console.error('Error saving user:', err);
      alert('Failed to save user. See console.');
    }
  };

  const deleteUser = async (userId) => {
    if (!confirm('Delete this user?')) return;
    try {
      await axios.delete(`${baseURL}/api/user/delete/${userId}`);
      setUsers(users.filter(u => u.id !== userId));
      alert('User deleted');
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Failed to delete user.');
    }
  };

  // ---------- ROOMS CRUD ----------
  const openAddRoom = () => {
    setEditingRoom(null);
    setRoomForm({ roomType: '', roomNumber: '', bedType: '', price: '', availability: 'Available', location: '' });
    setShowRoomForm(true);
  };

  const openEditRoom = (room) => {
    setEditingRoom(room);
    setRoomForm({ ...room });
    setShowRoomForm(true);
  };

  const saveRoom = async () => {
    try {
      if (editingRoom) {
        // updateRoom expects a Room object PUT /api/rooms/update
        await axios.put(`${baseURL}/api/rooms/update`, { ...editingRoom, ...roomForm });
        // optimistically refresh
        await fetchRooms();
        alert('Room updated');
      } else {
        await axios.post(`${baseURL}/api/rooms/add`, roomForm);
        await fetchRooms();
        alert('Room added');
      }
      setShowRoomForm(false);
    } catch (err) {
      console.error('Error saving room:', err);
      alert('Failed to save room.');
    }
  };

  const fetchRooms = async () => {
    try {
      const res = await axios.get(`${baseURL}/api/rooms/all`);
      setRooms(res.data || []);
    } catch (err) {
      console.error('Error fetching rooms:', err);
    }
  };

  const deleteRoom = async (roomId) => {
    if (!confirm('Delete this room?')) return;
    try {
      await axios.delete(`${baseURL}/api/rooms/delete/${roomId}`);
      setRooms(rooms.filter(r => r.id !== roomId));
      alert('Room deleted');
    } catch (err) {
      console.error('Error deleting room:', err);
      alert('Failed to delete room');
    }
  };

  // ---------- RESERVATIONS CRUD ----------
  const openAddReservation = () => {
    setEditingReservation(null);
    setReservationForm({ customerName: '', roomType: '', checkInDate: '', checkOutDate: '', totalPrice: 0 });
    setShowReservationForm(true);
  };

  const openEditReservation = (resv) => {
    setEditingReservation(resv);
    setReservationForm({ ...resv });
    setShowReservationForm(true);
  };

  const saveReservation = async () => {
    try {
      if (editingReservation) {
        // PUT /api/reservations/update/{id}
        const resp = await axios.put(`${baseURL}/api/reservations/update/${editingReservation.id}`, reservationForm);
        setReservations(reservations.map(r => (r.id === resp.data.id ? resp.data : r)));
        alert('Reservation updated');
      } else {
        const resp = await axios.post(`${baseURL}/api/reservations/add`, reservationForm);
        setReservations(prev => [resp.data, ...prev]);
        alert('Reservation created');
      }
      setShowReservationForm(false);
    } catch (err) {
      console.error('Error saving reservation:', err);
      alert('Failed to save reservation');
    }
  };

  const deleteReservation = async (id) => {
    if (!confirm('Delete this reservation?')) return;
    try {
      await axios.delete(`${baseURL}/api/reservations/delete/${id}`);
      setReservations(reservations.filter(r => r.id !== id));
      alert('Reservation deleted');
    } catch (err) {
      console.error('Error deleting reservation:', err);
      alert('Failed to delete reservation');
    }
  };

  // ---------- PAYMENTS (Read & Delete & Update) ----------
  const deletePayment = async (id) => {
    if (!confirm('Delete this payment?')) return;
    try {
      await axios.delete(`${baseURL}/api/payments/delete/${id}`);
      setPayments(payments.filter(p => p.id !== id));
      alert('Payment deleted');
    } catch (err) {
      console.error('Error deleting payment:', err);
      alert('Failed to delete payment');
    }
  };

  const updatePaymentStatus = async (paymentId, newPayload) => {
    try {
      // your controller updates via PUT /api/payments/update/{id}
      const resp = await axios.put(`${baseURL}/api/payments/update/${paymentId}`, newPayload);
      setPayments(payments.map(p => (p.id === resp.data.id ? resp.data : p)));
      alert('Payment updated');
    } catch (err) {
      console.error('Error updating payment:', err);
      alert('Failed to update payment');
    }
  };

  // ---------- Logout ----------
  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  // ---------- UI ----------
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-blue-800 text-white p-4">
        <div className="text-2xl font-bold mb-10 flex items-center">
          <Hotel className="mr-2" />
          <span>Admin Panel</span>
        </div>

        <nav>
          <SidebarItem icon={<User />} label="Manage Users" active={activeTab === 'users'} onClick={() => setActiveTab('users')} />
          <SidebarItem icon={<Hotel />} label="Manage Rooms" active={activeTab === 'rooms'} onClick={() => setActiveTab('rooms')} />
          <SidebarItem icon={<Calendar />} label="Manage Reservations" active={activeTab === 'reservations'} onClick={() => setActiveTab('reservations')} />
          <SidebarItem icon={<CreditCard />} label="Payments" active={activeTab === 'payments'} onClick={() => setActiveTab('payments')} />
          <SidebarItem icon={<Settings />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          <SidebarItem icon={<LogOut />} label="Logout" active={false} onClick={handleLogout} />
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto">
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-800 capitalize">
            {activeTab === 'users' && 'Manage Users'}
            {activeTab === 'rooms' && 'Manage Rooms'}
            {activeTab === 'reservations' && 'Manage Reservations'}
            {activeTab === 'payments' && 'Payments'}
            {activeTab === 'settings' && 'Settings'}
          </h1>

          <div className="flex items-center gap-2">
            <button className="bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center" onClick={() => { if (activeTab === 'users') openAddUser(); if (activeTab === 'rooms') openAddRoom(); if (activeTab === 'reservations') openAddReservation(); }}>
              <Plus className="mr-2" /> New
            </button>
            <button className="bg-gray-100 px-3 py-2 rounded-lg" onClick={fetchAll}>Refresh</button>
          </div>
        </header>

        <main className="p-6">
          {isLoading && <div className="mb-4">Loading...</div>}

          {/* USERS TABLE */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="text-left py-3 px-4">ID</th>
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Phone</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{u.id}</td>
                      <td className="py-3 px-4">{u.username}</td>
                      <td className="py-3 px-4">{u.email}</td>
                      <td className="py-3 px-4">{u.phoneNumber}</td>
                      <td className="py-3 px-4">{u.role}</td>
                      <td className="py-3 px-4">
                        <button className="mr-2 p-2 rounded hover:bg-gray-100" onClick={() => openEditUser(u)}><Edit2 /></button>
                        <button className="p-2 rounded hover:bg-red-50 text-red-600" onClick={() => deleteUser(u.id)}><Trash2 /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ROOMS TABLE */}
          {activeTab === 'rooms' && (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="text-left py-3 px-4">ID</th>
                    <th className="text-left py-3 px-4">Room No</th>
                    <th className="text-left py-3 px-4">Type</th>
                    <th className="text-left py-3 px-4">Bed</th>
                    <th className="text-left py-3 px-4">Price</th>
                    <th className="text-left py-3 px-4">Availability</th>
                    <th className="text-left py-3 px-4">Location</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map(r => (
                    <tr key={r.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{r.id}</td>
                      <td className="py-3 px-4">{r.roomNumber}</td>
                      <td className="py-3 px-4">{r.roomType}</td>
                      <td className="py-3 px-4">{r.bedType}</td>
                      <td className="py-3 px-4">${r.price}</td>
                      <td className="py-3 px-4">{r.availability}</td>
                      <td className="py-3 px-4">{r.location}</td>
                      <td className="py-3 px-4">
                        <button className="mr-2 p-2 rounded hover:bg-gray-100" onClick={() => openEditRoom(r)}><Edit2 /></button>
                        <button className="p-2 rounded hover:bg-red-50 text-red-600" onClick={() => deleteRoom(r.id)}><Trash2 /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* RESERVATIONS TABLE */}
          {activeTab === 'reservations' && (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="text-left py-3 px-4">ID</th>
                    <th className="text-left py-3 px-4">Customer</th>
                    <th className="text-left py-3 px-4">Room Type</th>
                    <th className="text-left py-3 px-4">Check-In</th>
                    <th className="text-left py-3 px-4">Check-Out</th>
                    <th className="text-left py-3 px-4">Total</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map(r => (
                    <tr key={r.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{r.id}</td>
                      <td className="py-3 px-4">{r.customerName}</td>
                      <td className="py-3 px-4">{r.roomType}</td>
                      <td className="py-3 px-4">{r.checkInDate}</td>
                      <td className="py-3 px-4">{r.checkOutDate}</td>
                      <td className="py-3 px-4">${r.totalPrice}</td>
                      <td className="py-3 px-4">
                        <button className="mr-2 p-2 rounded hover:bg-gray-100" onClick={() => openEditReservation(r)}><Edit2 /></button>
                        <button className="p-2 rounded hover:bg-red-50 text-red-600" onClick={() => deleteReservation(r.id)}><Trash2 /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PAYMENTS TABLE */}
          {activeTab === 'payments' && (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="text-left py-3 px-4">ID</th>
                    <th className="text-left py-3 px-4">Reservation ID</th>
                    <th className="text-left py-3 px-4">Customer</th>
                    <th className="text-left py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Method</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{p.id}</td>
                      <td className="py-3 px-4">{p.reservationId}</td>
                      <td className="py-3 px-4">{p.customerName}</td>
                      <td className="py-3 px-4">${p.amount}</td>
                      <td className="py-3 px-4">{p.paymentMethod}</td>
                      <td className="py-3 px-4">{p.status}</td>
                      <td className="py-3 px-4">
                        <button className="mr-2 p-2 rounded hover:bg-gray-100" onClick={() => updatePaymentStatus(p.id, { ...p, status: p.status === 'Paid' ? 'Pending' : 'Paid' })}>Toggle Status</button>
                        <button className="p-2 rounded hover:bg-red-50 text-red-600" onClick={() => deletePayment(p.id)}><Trash2 /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* SETTINGS - placeholder */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-lg shadow p-6">Admin settings coming soon.</div>
          )}
        </main>
      </div>

      {/* ---------- Modals / Forms (simple) ---------- */}

      {/* USER FORM */}
      {showUserForm && (
        <Modal onClose={() => setShowUserForm(false)}>
          <h3 className="text-lg font-semibold mb-4">{editingUser ? 'Edit User' : 'Add User'}</h3>
          <div className="grid grid-cols-1 gap-3">
            <input className="p-2 border rounded" placeholder="Full name" value={userForm.username} onChange={(e) => setUserForm({ ...userForm, username: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Phone" value={userForm.phoneNumber} onChange={(e) => setUserForm({ ...userForm, phoneNumber: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Password" type="password" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
            <select className="p-2 border rounded" value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
              <option>USER</option>
              <option>ADMIN</option>
            </select>
            <div className="flex justify-end gap-2 mt-2">
              <button className="px-3 py-2 bg-gray-300 rounded" onClick={() => setShowUserForm(false)}>Cancel</button>
              <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={saveUser}>{editingUser ? 'Save' : 'Create'}</button>
            </div>
          </div>
        </Modal>
      )}

      {/* ROOM FORM */}
      {showRoomForm && (
        <Modal onClose={() => setShowRoomForm(false)}>
          <h3 className="text-lg font-semibold mb-4">{editingRoom ? 'Edit Room' : 'Add Room'}</h3>
          <div className="grid grid-cols-1 gap-3">
            <input className="p-2 border rounded" placeholder="Room Type" value={roomForm.roomType} onChange={(e) => setRoomForm({ ...roomForm, roomType: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Room Number" value={roomForm.roomNumber} onChange={(e) => setRoomForm({ ...roomForm, roomNumber: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Bed Type" value={roomForm.bedType} onChange={(e) => setRoomForm({ ...roomForm, bedType: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Price" value={roomForm.price} onChange={(e) => setRoomForm({ ...roomForm, price: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Location" value={roomForm.location} onChange={(e) => setRoomForm({ ...roomForm, location: e.target.value })} />
            <select className="p-2 border rounded" value={roomForm.availability} onChange={(e) => setRoomForm({ ...roomForm, availability: e.target.value })}>
              <option>Available</option>
              <option>Booked</option>
            </select>
            <div className="flex justify-end gap-2 mt-2">
              <button className="px-3 py-2 bg-gray-300 rounded" onClick={() => setShowRoomForm(false)}>Cancel</button>
              <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={saveRoom}>{editingRoom ? 'Save' : 'Create'}</button>
            </div>
          </div>
        </Modal>
      )}

      {/* RESERVATION FORM */}
      {showReservationForm && (
        <Modal onClose={() => setShowReservationForm(false)}>
          <h3 className="text-lg font-semibold mb-4">{editingReservation ? 'Edit Reservation' : 'Add Reservation'}</h3>
          <div className="grid grid-cols-1 gap-3">
            <input className="p-2 border rounded" placeholder="Customer Name" value={reservationForm.customerName} onChange={(e) => setReservationForm({ ...reservationForm, customerName: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Room Type" value={reservationForm.roomType} onChange={(e) => setReservationForm({ ...reservationForm, roomType: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Check-in (YYYY-MM-DD)" value={reservationForm.checkInDate} onChange={(e) => setReservationForm({ ...reservationForm, checkInDate: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Check-out (YYYY-MM-DD)" value={reservationForm.checkOutDate} onChange={(e) => setReservationForm({ ...reservationForm, checkOutDate: e.target.value })} />
            <input className="p-2 border rounded" placeholder="Total Price" value={reservationForm.totalPrice} type="number" onChange={(e) => setReservationForm({ ...reservationForm, totalPrice: e.target.value })} />
            <div className="flex justify-end gap-2 mt-2">
              <button className="px-3 py-2 bg-gray-300 rounded" onClick={() => setShowReservationForm(false)}>Cancel</button>
              <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={saveReservation}>{editingReservation ? 'Save' : 'Create'}</button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
}

/* ---------- small helper components ---------- */

function SidebarItem({ icon, label, active, onClick }) {
  return (
    <div
      className={`flex items-center p-3 mb-2 rounded-lg cursor-pointer transition-colors ${active ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
      onClick={onClick}
    >
      <div className="mr-3">{icon}</div>
      <span>{label}</span>
    </div>
  );
}

function Modal({ children, onClose = () => { } }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg w-full max-w-2xl p-6 relative">
        <button className="absolute top-3 right-3 text-gray-500" onClick={onClose}>✕</button>
        {children}
      </div>
    </div>
  );
}
