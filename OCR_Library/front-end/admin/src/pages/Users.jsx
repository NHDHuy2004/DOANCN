import { useEffect, useMemo, useState } from 'react'
import Sidebar from '../components/Layout/Sidebar'
import Topbar from '../components/Layout/Topbar'
import UserModal from '../components/UserModal'
import ConfirmDialog from '../components/ConfirmDialog'
import { getUsers, getRoles, updateUserRole, deleteUser, createUser, resetPassword, updateUser } from '../api/users'
import '../styles/buttons.css'

export default function Users() {
  const [users, setUsers] = useState([])
  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  
  // Modal states
  const [showUserModal, setShowUserModal] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [showResetDialog, setShowResetDialog] = useState(false)
  const [modalMode, setModalMode] = useState('create')
  const [selectedUser, setSelectedUser] = useState(null)
  const [userToDelete, setUserToDelete] = useState(null)
  const [userToReset, setUserToReset] = useState(null)

  const currentUser = useMemo(()=>{
    try { return JSON.parse(localStorage.getItem('currentUser')||'null') } catch { return null }
  }, [])

  const isAdmin = currentUser?.role === 'admin'

  useEffect(() => {
    (async () => {
      try {
        const [u, r] = await Promise.all([getUsers(), getRoles()])
        console.log('Users response:', u)
        console.log('Roles response:', r)
        if (u?.success) setUsers(u.users)
        if (r?.success) setRoles(r.roles)
      } catch (e) {
        console.error('Error loading users:', e)
        setError('Không thể tải danh sách người dùng')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const changeRole = async (id, roleId) => {
    await updateUserRole(id, roleId)
    setUsers((prev)=> prev.map(u=> u._id===id? { ...u, role_id: roleId, role: roles.find(r=>r._id===roleId)?.name || u.role } : u))
  }

  const handleDelete = async (id) => {
    setUserToDelete(id)
    setShowConfirmDialog(true)
  }

  const confirmDelete = async () => {
    if (!userToDelete) return
    try {
      await deleteUser(userToDelete)
      setUsers((prev)=> prev.filter(u=> u._id !== userToDelete))
      alert('Xóa người dùng thành công!')
    } catch (error) {
      alert('Lỗi khi xóa: ' + (error.response?.data?.error || error.message))
    } finally {
      setUserToDelete(null)
    }
  }

  const handleCreate = () => {
    setModalMode('create')
    setSelectedUser(null)
    setShowUserModal(true)
  }

  const handleEdit = (user) => {
    setModalMode('edit')
    setSelectedUser(user)
    setShowUserModal(true)
  }

  const handleSaveUser = async (formData, mode) => {
    try {
      if (mode === 'create') {
        const res = await createUser(formData)
        if (res?.success) {
          const u = await getUsers()
          if (u?.success) setUsers(u.users)
          alert('Tạo người dùng thành công!')
        }
      } else {
        const res = await updateUser(selectedUser._id, formData)
        if (res?.success) {
          setUsers(prev => prev.map(u => 
            u._id === selectedUser._id ? res.user : u
          ))
          alert('Cập nhật người dùng thành công!')
        }
      }
    } catch (error) {
      throw error
    }
  }

  const handleResetPwd = (id) => {
    setUserToReset(id)
    setShowResetDialog(true)
  }

  const confirmResetPassword = async () => {
    if (!userToReset) return
    const newPwd = prompt('Nhập mật khẩu mới (>=6 ký tự):')
    if (!newPwd || newPwd.length < 6) {
      alert('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }
    try {
      await resetPassword(userToReset, newPwd)
      alert('Đã reset mật khẩu thành công!')
    } catch (error) {
      alert('Lỗi khi reset mật khẩu: ' + (error.response?.data?.error || error.message))
    } finally {
      setUserToReset(null)
    }
  }

  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Topbar title="User Management" />

        {!isAdmin && <div className="alert">Chỉ Admin mới có quyền truy cập</div>}
        {error && <div className="alert">{error}</div>}

        {isAdmin && (
          <div className="panel">
            <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Danh sách người dùng ({users.length})</span>
              <button className="btn primary" onClick={handleCreate}>
                <i className="fas fa-user-plus"></i> Thêm người dùng
              </button>
            </div>
            
            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem' }}></i>
                <p>Đang tải...</p>
              </div>
            ) : users.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#6c757d' }}>
                <i className="fas fa-users" style={{ fontSize: '3rem', marginBottom: '1rem' }}></i>
                <p>Chưa có người dùng nào</p>
              </div>
            ) : (
              <div className="table">
                <div className="thead">
                  <div>Email</div>
                  <div>Tên</div>
                  <div>Vai trò</div>
                  <div>Hành động</div>
                </div>
                {users.map(u => (
                  <div key={u._id} className="trow">
                    <div>
                      <strong>{u.email}</strong>
                      {u._id === currentUser?._id && (
                        <span className="badge info" style={{ marginLeft: '8px', fontSize: '11px' }}>
                          Bạn
                        </span>
                      )}
                    </div>
                    <div>{u.name}</div>
                    <div>
                      {isAdmin ? (
                        <select 
                          value={u.role_id} 
                          onChange={(e) => changeRole(u._id, e.target.value)}
                          className="form-control"
                          style={{ width: 'auto', minWidth: '120px' }}
                        >
                          {roles.map(r => (
                            <option key={r._id} value={r._id}>{r.name}</option>
                          ))}
                        </select>
                      ) : (
                        <span className="badge">{u.role}</span>
                      )}
                    </div>
                    <div className="actions">
                      {isAdmin && (
                        <>
                          <button 
                            className="btn warning btn-sm" 
                            onClick={() => handleEdit(u)}
                            title="Chỉnh sửa"
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button 
                            className="btn info btn-sm" 
                            onClick={() => handleResetPwd(u._id)}
                            title="Reset mật khẩu"
                          >
                            <i className="fas fa-key"></i>
                          </button>
                          <button 
                            className="btn danger btn-sm" 
                            onClick={() => handleDelete(u._id)}
                            disabled={u._id === currentUser?._id}
                            title={u._id === currentUser?._id ? 'Không thể xóa chính mình' : 'Xóa'}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Floating Action Button */}
        {isAdmin && (
          <button className="fab" onClick={handleCreate} title="Thêm người dùng">
            <i className="fas fa-user-plus"></i>
          </button>
        )}

        {/* User Modal */}
        <UserModal
          isOpen={showUserModal}
          onClose={() => setShowUserModal(false)}
          onSave={handleSaveUser}
          user={selectedUser}
          roles={roles}
          mode={modalMode}
        />

        {/* Confirm Delete Dialog */}
        <ConfirmDialog
          isOpen={showConfirmDialog}
          onClose={() => {
            setShowConfirmDialog(false)
            setUserToDelete(null)
          }}
          onConfirm={confirmDelete}
          title="Xác nhận xóa người dùng"
          message="Bạn có chắc chắn muốn xóa người dùng này? Hành động này không thể hoàn tác."
          type="danger"
        />

        {/* Confirm Reset Password Dialog */}
        <ConfirmDialog
          isOpen={showResetDialog}
          onClose={() => {
            setShowResetDialog(false)
            setUserToReset(null)
          }}
          onConfirm={confirmResetPassword}
          title="Xác nhận reset mật khẩu"
          message="Bạn có chắc chắn muốn reset mật khẩu cho người dùng này?"
          type="warning"
        />
      </main>
    </div>
  )
}
