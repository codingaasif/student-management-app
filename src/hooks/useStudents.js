/* eslint-disable react-hooks/immutability */
import { useState, useEffect } from "react";

const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = () => {
    setLoading(true);
    setTimeout(() => {
      const initialData = [
        { id: 1, name: "Aasif Noor", email: "aasif@example.com", age: 23 },
        { id: 2, name: "Zikra", email: "zikra@example.com", age: 19 },
        { id: 3, name: "Zaiba Kulsum", email: "zaiba@example.com", age: 20 },
        { id: 4, name: "Rahul Kumar", email: "rahul@example.com", age: 21 },
        { id: 5, name: "Salman Khan", email: "salman@example.com", age: 26 },
        { id: 6, name: "Aditya Kumar", email: "aditya@example.com", age: 24 },
        { id: 7, name: "Washif Alam", email: "washif@example.com", age: 25 },
        { id: 8, name: "Sana Khan", email: "sana@example.com", age: 22 },
      ];
      setStudents(initialData);
      setFilteredStudents(initialData);
      setLoading(false);
    }, 1000);
  };

  // Search functionality
  useEffect(() => {
    if (searchTerm) {
      const filtered = students.filter(
        (student) =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.email.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  }, [searchTerm, students]);

  // add student
  const addStudent = (studentData) => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const newStudent = {
          ...studentData,
          id: students.length + 1,
        };
        setStudents([...students, newStudent]);
        setLoading(false);
        resolve(newStudent);
      }, 500);
    });
  };

  // update student
  const updateStudent = (id, updatedData) => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedStudents = students.map((student) =>
          student.id === id ? { ...student, ...updatedData } : student,
        );
        setStudents(updatedStudents);
        setLoading(false);
        resolve(updatedStudents);
      }, 500);
    });
  };

  // delete student
  const deleteStudent = (id) => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = students.filter((student) => student.id !== id);
        setStudents(filtered);
        setLoading(false);
        resolve(filtered);
      }, 500);
    });
  };

  return {
    students: filteredStudents,
    allStudents: students,
    loading,
    searchTerm,
    setSearchTerm,
    addStudent,
    updateStudent,
    deleteStudent,
  };
};

export default useStudents;
