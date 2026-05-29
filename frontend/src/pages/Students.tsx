import { useEffect, useState, useCallback } from "react";
import { fetchStudents, createStudent, updateStudent, deleteStudent } from "../api/students";
import { Student, StudentFormData, Pagination } from "../types";
import StudentModal from "../components/StudentModal";
import { useAuth } from "../context/AuthContext";

export default function Students() {
  const { isAdmin } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchStudents({ page, limit: 10, search: search || undefined, status: status || undefined });
      setStudents(data.students);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    const timer = setTimeout(loadStudents, search ? 300 : 0);
    return () => clearTimeout(timer);
  }, [loadStudents, search]);

  const handleSave = async (formData: StudentFormData) => {
    if (editing) {
      await updateStudent(editing._id, formData);
    } else {
      await createStudent(formData);
    }
    await loadStudents();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this student?")) return;
    try {
      await deleteStudent(id);
      await loadStudents();
    } catch {
      alert("You do not have permission to delete students.");
    }
  };

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (student: Student) => {
    setEditing(student);
    setModalOpen(true);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Students</h2>
          <p>
            {isAdmin
              ? "Full access — add, edit, and delete student records"
              : "Add and edit students (delete requires admin)"}
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Student</button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="filters">
            <input
              type="search"
              placeholder="Search by name, email, ID..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="graduated">Graduated</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading students...</div>
        ) : students.length === 0 ? (
          <div className="empty-state">No students found. Add your first student to get started.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td><strong>{s.studentId}</strong></td>
                    <td>{s.firstName} {s.lastName}</td>
                    <td>{s.email}</td>
                    <td>{s.course}</td>
                    <td>{s.department}</td>
                    <td><span className={`badge badge-${s.status}`}>{s.status}</span></td>
                    <td>
                      <div className="actions">
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(s)}>Edit</button>
                        {isAdmin && (
                          <button className="btn btn-ghost btn-sm" style={{ color: "var(--danger)" }} onClick={() => handleDelete(s._id)}>Delete</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pagination && pagination.pages > 1 && (
          <div className="pagination">
            <span>Showing page {pagination.page} of {pagination.pages} ({pagination.total} total)</span>
            <div className="pagination-btns">
              <button className="btn btn-outline btn-sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
              <button className="btn btn-outline btn-sm" disabled={page >= pagination.pages} onClick={() => setPage((p) => p + 1)}>Next</button>
            </div>
          </div>
        )}
      </div>

      {modalOpen && (
        <StudentModal
          student={editing}
          isAdmin={isAdmin}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </>
  );
}
