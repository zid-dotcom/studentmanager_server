




import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getallstudentsApi, deletestudentbyID } from './services/AllApis'

const Landing = () => {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const nav = useNavigate()

  const fetchAllStudents = async () => {
    try {
      const result = await getallstudentsApi()
      setData(result.data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  useEffect(() => {
    fetchAllStudents()
  }, [])

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this student?')
    if (!confirmDelete) return

    try {
      const result = await deletestudentbyID(id)
      console.log('Deleted:', result)
      fetchAllStudents()
    } catch (error) {
      console.error('Error deleting student:', error)
    }
  }

  const filteredData = data.filter((item) => {
    const searchTerm = search.toLowerCase()
    return (
      item.name.toLowerCase().includes(searchTerm) ||
      item.cource.toLowerCase().includes(searchTerm) ||
      item.batch.toLowerCase().includes(searchTerm)
    )
  })

  const handleUpdateClick = (id) => {
    nav(`/update/${id}`)
  }

  

  return (
    <div className="container py-4">

      <h2 className="text-center mb-4">Student Management</h2>

      <div className="d-flex justify-content-center mb-3">
        <input
          type="text"
          placeholder="Search by name, course, or batch"
          className="form-control w-50"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover table-striped text-center align-middle">
          <thead className="table-success">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Batch</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.cource}</td>
                  <td>{item.batch}</td>
                  <td>{item.grade}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="btn btn-danger btn-sm m-1"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleUpdateClick(item._id)}
                      className="btn btn-success btn-sm m-1"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Landing
