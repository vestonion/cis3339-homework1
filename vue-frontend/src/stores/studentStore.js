import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = 'http://localhost:3000/api/students'

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status}).`)
  }

  return data
}

export const useStudentStore = defineStore('students', () => {
  const student = ref(null)
  const loading = ref(false)
  const message = ref('')
  const error = ref('')

  async function searchStudent(name) {
    student.value = null
    message.value = ''
    error.value = ''
    loading.value = true

    try {
      const url = `${API_URL}?name=${encodeURIComponent(name)}`
      student.value = await request(url)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addStudent(newStudent) {
    message.value = ''
    error.value = ''
    loading.value = true

    try {
      await request(API_URL, {
        method: 'POST',
        body: JSON.stringify({
          studentId: newStudent.id,
          name: newStudent.name,
          phone: newStudent.phone,
          zip: newStudent.zip,
        }),
      })

      message.value = 'Student added successfully.'
      return true
    } catch (err) {
      error.value = err.message
      return false
    } finally {
      loading.value = false
    }
  }

  async function deleteStudent(studentId) {
    message.value = ''
    error.value = ''
    loading.value = true

    try {
      const url = `${API_URL}/${encodeURIComponent(studentId)}`
      const result = await request(url, { method: 'DELETE' })
      student.value = null
      message.value = result.message
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    student,
    loading,
    message,
    error,
    searchStudent,
    addStudent,
    deleteStudent,
  }
})