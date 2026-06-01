import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Modal } from "react-bootstrap";
import { fetchUsers, addUser, updateUser, deleteUser } from "../../../store/actions/userActions";
import { getPermissions, addPermission, updatePermission, deletePermission } from "../../../services/permissionService";
import { getRoles, addRole, updateRole, deleteRole } from "../../../services/rolsService";
function User() {
  const dispatch = useDispatch();

  // جلب قائمة المستخدمين من Redux
  const usersState = useSelector((state) => state.users);
  const usersList = Array.isArray(usersState?.users) ? usersState.users : [];

  // حالات الصلاحيات والأدوار
  const [permissions, setPermissions] = useState([]);
  const [roles, setRoles] = useState([]);

  // حالة النافذة المنبثقة (Modal) لإضافة مستخدم
  const [showAddModal, setShowAddModal] = useState(false);
  const [editId, setEditId] = useState(null);

  // حالة النموذج (Form)
  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    role: "",
    permission: ""
  });

  // تحميل البيانات عند فتح الصفحة
  useEffect(() => {
    // محاولة جلب المستخدمين إذا كانت الأكشن مدعومة
    try {
      if (fetchUsers) dispatch(fetchUsers());
    } catch (e) { console.error("fetchUsers action is not fully implemented", e); }

    if (getPermissions) {
      getPermissions()
        .then(res => {
          const data = res.data.results || res.data;
          setPermissions(Array.isArray(data) ? data : []);
        })
        .catch(err => console.log(err));
    } else {
      console.warn("getPermissions is undefined. Please implement it in permissionService.js");
    }

    if (getRoles) {
      getRoles()
        .then(res => {
          const data = res.data.results || res.data;
          setRoles(Array.isArray(data) ? data : []);
        })
        .catch(err => console.log(err));
    } else {
      console.warn("getRoles is undefined. Please implement it in rolsService.js");
    }

  }, [dispatch]);

  // تحديث حالة النموذج عند الكتابة في الحقول
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleAddRole = async () => {
    const roleName = window.prompt("أدخل اسم الدور الجديد (Role Name):");
    if (roleName) {
      try {
        const res = await addRole({ name: roleName });
        const newRole = res.data;
        setRoles([...roles, newRole]);
        setForm({ ...form, role: newRole.id });
      } catch (err) {
        alert("حدث خطأ أثناء إضافة الدور");
      }
    }
  };

  const handleAddPermission = async () => {
    const permName = window.prompt("أدخل اسم الصلاحية الجديدة (Permission Name):");
    if (permName) {
      try {
        const res = await addPermission({ name: permName });
        const newPerm = res.data;
        setPermissions([...permissions, newPerm]);
        setForm({ ...form, permission: newPerm.id });
      } catch (err) {
        alert("حدث خطأ أثناء إضافة الصلاحية");
      }
    }
  };
  const handleEditUser = (user) => {

    setEditId(user.id);

    setForm({
      name: user.first_name || "",
      username: user.username || "",
      password: "",
      role: user.role?.id || user.role || "",
      permission: user.permission?.id || user.permission || ""
    });

    setShowAddModal(true);
  };

  // إرسال بيانات المستخدم الجديد
  const handleAddSubmit = (e) => {
    e.preventDefault();

    try {

      if (editId) {

        dispatch(updateUser(editId, form));

      } else {

        dispatch(addUser(form));

      }

    } catch (e) {
      console.error(e);
    }

    setForm({
      name: "",
      username: "",
      password: "",
      role: "",
      permission: ""
    });

    setEditId(null);

    setShowAddModal(false);
  };

  // وظيفة لحذف المستخدم
  const handleDeleteUser = (id) => {
    if (window.confirm("هل أنت متأكد من حذف المستخدم؟")) {
      dispatch(deleteUser(id));
    }
  };


  return (
    <>
      {/* عنوان الصفحة والمسار (Breadcrumb) */}
      <div className="page-titles">
        <ol className="breadcrumb">
          <li className="breadcrumb-item active"><Link to={"#"}>Dashboard</Link></li>
          <li className="breadcrumb-item"><Link to={"#"}>Users</Link></li>
        </ol>
      </div>

      <div className="row mb-5 align-items-center">
        <div className="col-lg-3 mb-4 mb-lg-0">
          {/* زر إضافة مستخدم يفتح الـ Modal */}
          <button
            className="btn btn-outline-primary light btn-lg btn-block rounded"
            onClick={() => setShowAddModal(true)}
          >
            + New User
          </button>
        </div>
        <div className="col-lg-9">
          <div className="card m-0 ">
            <div className="card-body py-3 py-md-2">
              <div className="row align-items-center">
                <div className="col-md-5 mb-3 mb-md-0">
                  <div className="media align-items-end">
                    <span className="me-2 mb-1">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0)">
                          <path d="M21 24H3C2.73478 24 2.48043 23.8946 2.29289 23.7071C2.10536 23.5196 2 23.2652 2 23V22.008C2.00287 20.4622 2.52021 18.9613 3.47044 17.742C4.42066 16.5227 5.74971 15.6544 7.248 15.274C7.46045 15.2219 7.64959 15.1008 7.78571 14.9296C7.92182 14.7583 7.9972 14.5467 8 14.328V13.322L6.883 12.206C6.6032 11.9313 6.38099 11.6036 6.22937 11.2419C6.07776 10.8803 5.99978 10.4921 6 10.1V5.96201C6.01833 4.41693 6.62821 2.93765 7.70414 1.82861C8.78007 0.719572 10.2402 0.0651427 11.784 5.16174e-06C12.5992 -0.00104609 13.4067 0.158488 14.1603 0.469498C14.9139 0.780509 15.5989 1.2369 16.1761 1.81263C16.7533 2.38835 17.2114 3.07213 17.5244 3.82491C17.8373 4.5777 17.999 5.38476 18 6.20001V10.1C17.9997 10.4949 17.9204 10.8857 17.7666 11.2495C17.6129 11.6132 17.388 11.9426 17.105 12.218L16 13.322V14.328C16.0029 14.5469 16.0784 14.7586 16.2147 14.9298C16.351 15.1011 16.5404 15.2221 16.753 15.274C18.251 15.6548 19.5797 16.5232 20.5298 17.7424C21.4798 18.9617 21.997 20.4624 22 22.008V23C22 23.2652 21.8946 23.5196 21.7071 23.7071C21.5196 23.8946 21.2652 24 21 24ZM4 22H20C19.9954 20.8996 19.6249 19.8319 18.9469 18.9651C18.2689 18.0983 17.3219 17.4816 16.255 17.212C15.6125 17.0494 15.0423 16.6779 14.6341 16.1558C14.2259 15.6337 14.0028 14.9907 14 14.328V12.908C14.0001 12.6428 14.1055 12.3885 14.293 12.201L15.703 10.792C15.7965 10.7026 15.8711 10.5952 15.9221 10.4763C15.9731 10.3574 15.9996 10.2294 16 10.1V6.20001C16.0017 5.09492 15.5671 4.03383 14.7907 3.24737C14.0144 2.46092 12.959 2.01265 11.854 2.00001C10.8264 2.04117 9.85379 2.47507 9.1367 3.21225C8.41962 3.94943 8.01275 4.93367 8 5.96201V10.1C7.99979 10.2266 8.0249 10.352 8.07384 10.4688C8.12278 10.5856 8.19458 10.6914 8.285 10.78L9.707 12.2C9.89455 12.3875 9.99994 12.6418 10 12.907V14.327C9.99724 14.9896 9.77432 15.6325 9.3663 16.1545C8.95827 16.6766 8.3883 17.0482 7.746 17.211C6.67872 17.4804 5.73137 18.0972 5.05318 18.9642C4.37498 19.8313 4.00447 20.8993 4 22Z" fill="var(--primary)" />
                        </g>
                        <defs>
                          <clipPath id="clip0">
                            <rect width="24" height="24" fill="var(--primary)" />
                          </clipPath>
                        </defs>
                      </svg>
                    </span>
                    <div className="media-body ms-1">
                      <p className="mb-1 fs-14">Total Users</p>
                      <h3 className="mb-0 font-w600 fs-20">{usersList.length} Users</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* جدول عرض المستخدمين */}
      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table display mb-4 fs-14 dataTable no-footer">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Username</th>
                      <th>Role</th>
                      <th>Permission</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.length > 0 ? (
                      usersList.map((user, index) => (
                        <tr key={user.id || index}>
                          <td>{user.first_name}</td>
                          <td>{user.username}</td>
                          <td>{user.role?.name || user.role || '-'}</td>
                          <td>{user.permission?.name || user.permission || '-'}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-primary shadow btn-sm me-2"
                              onClick={() => handleEditUser(user)}
                            >
                              <i className="fas fa-pencil-alt"></i> تعديل
                            </button>

                            <button
                              type="button"
                              className="btn btn-danger shadow btn-sm"
                              onClick={() => handleDeleteUser(user.id)}
                            >
                              <i className="fas fa-trash"></i> حذف
                            </button>

                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center py-4">No users found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* نافذة منبثقة (Modal) لإضافة مستخدم */}
      <Modal className="modal fade" show={showAddModal} onHide={() => setShowAddModal(false)}>
        <div className="modal-content">
          <form onSubmit={handleAddSubmit}>
            <div className="modal-header">
              <h4 className="modal-title fs-20">{editId ? "Edit User" : "Add New User"}</h4>
              <button type="button" className="btn-close" onClick={() => setShowAddModal(false)}><span>&times;</span></button>
            </div>
            <div className="modal-body">
              <div className="form-group mb-3">
                <label className="text-black font-w500">name</label>
                <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required placeholder="Enter name" />
              </div>
              <div className="form-group mb-3">
                <label className="text-black font-w500">username</label>
                <input type="text" className="form-control" name="username" value={form.username} onChange={handleChange} required placeholder="Enter username" />
              </div>
              <div className="form-group mb-3">
                <label className="text-black font-w500">password</label>
                <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required placeholder="Enter password" />
              </div>
              <div className="form-group mb-3">
                <label className="text-black font-w500">Role</label>
                <div className="d-flex">
                  <select className="form-control" name="role" value={form.role} onChange={handleChange}>
                    <option value="">Select Role</option>
                    {Array.isArray(roles) && roles.map((r) => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                  <button type="button" className="btn btn-secondary ms-2" onClick={handleAddRole}>+</button>
                </div>
              </div>
              <div className="form-group mb-3">
                <label className="text-black font-w500">Permission</label>
                <div className="d-flex">
                  <select className="form-control" name="permission" value={form.permission} onChange={handleChange}>
                    <option value="">Select Permission</option>
                    {Array.isArray(permissions) && permissions.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  <button type="button" className="btn btn-secondary ms-2" onClick={handleAddPermission}>+</button>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-danger light" onClick={() => setShowAddModal(false)}>Close</button>
              <button type="submit" className="btn btn-primary">{editId ? "Update User" : "Save User"}</button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
}

export default User;