import React, { Component } from "react";
import './index.css';

class StudentDetails extends Component {
  state = {
    studentList: [],
    newStudent: { Student_name: "", Age: "", Place: "", Branch: "" },
    searchTerm: ""
  };

  componentDidMount() {
    this.getStudentList();
  }

  getStudentList = async () => {
    const response = await fetch("http://localhost:5000/students");
    const data = await response.json();
    this.setState({ studentList: data });
  };

  handleChange = (e) => {
    this.setState({
      newStudent: { ...this.state.newStudent, [e.target.name]: e.target.value }
    });
  };

  addStudent = async () => {
    const { Student_name, Age, Place, Branch } = this.state.newStudent;
    if (!Student_name || !Age || !Place || !Branch) return alert("All fields required");
    await fetch("http://localhost:5000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.state.newStudent),
    });
    this.setState({ newStudent: { Student_name: "", Age: "", Place: "", Branch: "" } });
    this.getStudentList();
  };

  deleteStudent = async (id) => {
    await fetch(`http://localhost:5000/students/${id}`, { method: "DELETE" });
    this.getStudentList();
  };

  handleSearch = (e) => {
    this.setState({ searchTerm: e.target.value });
  };

  render() {
    const { studentList, newStudent, searchTerm } = this.state;
    const filteredStudents = studentList.filter((s) =>
      s.Student_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div style={{ padding: "30px", fontFamily: "Arial" }}>
        <h1>🎓 Student Management</h1>

        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={this.handleSearch}
          style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
        />

        <ul>
          {filteredStudents.map((student) => (
            <li key={student.Student_id}>
              <strong>{student.Student_name}</strong> — {student.Age} years — {student.Place} — {student.Branch}{" "}
              <button onClick={() => this.deleteStudent(student.Student_id)}>Delete</button>
            </li>
          ))}
        </ul>

        <h2>Add New Student</h2>
        <input name="Student_name" placeholder="Name" value={newStudent.Student_name} onChange={this.handleChange} />
        <input name="Age" placeholder="Age" value={newStudent.Age} onChange={this.handleChange} />
        <input name="Place" placeholder="Place" value={newStudent.Place} onChange={this.handleChange} />
        <input name="Branch" placeholder="Branch" value={newStudent.Branch} onChange={this.handleChange} />
        <button onClick={this.addStudent}>Add Student</button>
      </div>
    );
  }
}

export default StudentDetails;
