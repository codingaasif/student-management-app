/* eslint-disable no-unused-vars */
import { useState } from 'react';
import useStudents from './hooks/useStudents';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import DeleteConfirmation from './components/DeleteConfirmation';
import LoadingSpinner from './components/LoadingSpinner';
import { exportToExcel } from './utils/exportToExcel';
import './App.css';

function App() {
  const {
    students,
    allStudents,
    loading,
    searchTerm,
    setSearchTerm,
    addStudent,
    updateStudent,
    deleteStudent
  } = useStudents();

  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const handleAddStudent = async (studentData) => {
    try {
      await addStudent(studentData);
      setShowForm(false);
      alert('Student added successfully!');
    } catch (error) {
      alert('Error adding student. Please try again.');
    }
  };

  const handleEditStudent = async (studentData) => {
    try {
      await updateStudent(editStudent.id, studentData);
      setEditStudent(null);
      alert('Student updated successfully!');
    } catch (error) {
      alert('Error updating student. Please try again.');
    }
  };

  const handleDeleteStudent = async () => {
    try {
      await deleteStudent(deletingStudent.id);
      setDeletingStudent(null);
      alert('Student deleted successfully!');
    } catch (error) {
      alert('Error deleting student. Please try again.');
    }
  };

  const handleExport = () => {
    if (students.length === 0) {
      alert('No data to export');
      return;
    }
    exportToExcel(students, 'students_data.xlsx');
  };

  const handleExportAll = () => {
    if (allStudents.length === 0) {
      alert('No data to export');
      return;
    }
    exportToExcel(allStudents, 'all_students_data.xlsx');
  };

  if (loading && !students.length) {
    return <LoadingSpinner />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className='heading-center'>Student Management System</h1>
      </header>

      <main className="app-main">
        <div className="actions-bar">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="button-group">
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Add New Student
            </button>
            <button onClick={handleExport} className="btn-success">
              Export Filtered
            </button>
            <button onClick={handleExportAll} className="btn-info">
              Export All
            </button>
          </div>
        </div>

        {showForm && (
          <StudentForm
            onSubmit={handleAddStudent}
            onCancel={() => setShowForm(false)}
          />
        )}

        {editStudent && (
          <StudentForm
            student={editStudent}
            onSubmit={handleEditStudent}
            onCancel={() => setEditStudent(null)}
          />
        )}

        {deletingStudent && (
          <DeleteConfirmation
            studentName={deletingStudent.name}
            onConfirm={handleDeleteStudent}
            onCancel={() => setDeletingStudent(null)}
          />
        )}

        <StudentList
          students={students}
          onEdit={setEditStudent}
          onDelete={setDeletingStudent}
          loading={loading}
        />
      </main>
    </div>
  );
}

export default App;