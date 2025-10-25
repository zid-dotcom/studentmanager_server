import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getstudentbyID, updatestudentApi } from './services/AllApis'

const Editstudent = () => {
  const { id } = useParams()
  const nav = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cource: '',
    batch: '',
    grade: ''
  })

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const result = await getstudentbyID(id)
        console.log('Fetched student:', result.data)
        setFormData(result.data) // assuming your API returns a single student object
      } catch (error) {
        console.error('Error fetching student:', error)
      }
    }
    fetchStudent()
  }, [id])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // Submit updated student
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const result = await updatestudentApi(id, formData)
      console.log('Updated student:', result.data)
      alert('Student updated successfully!')
      nav('/') // redirect back to home after success
    } catch (error) {
      console.error('Error updating student:', error)
      alert('Failed to update student.')
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Edit Student Details</h2>
      <form
        onSubmit={handleSubmit}
        className="border p-4 rounded bg-light shadow-sm w-50 mx-auto"
      >
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Course</label>
          <input
            type="text"
            name="cource"
            className="form-control"
            value={formData.cource}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Batch</label>
          <input
            type="text"
            name="batch"
            className="form-control"
            value={formData.batch}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Grade</label>
          <input
            type="text"
            name="grade"
            className="form-control"
            value={formData.grade}
            onChange={handleChange}
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-success me-2">
            Update
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => nav('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default Editstudent
