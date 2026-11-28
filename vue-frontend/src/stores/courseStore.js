import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = 'http://localhost:3000/api/courses'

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

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([])
  const loading = ref(false)
  const message = ref('')
  const error = ref('')

  async function loadCourses() {
    error.value = ''
    loading.value = true

    try {
      courses.value = await request(API_URL)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addCourse(course) {
    message.value = ''
    error.value = ''
    loading.value = true

    try {
      await request(API_URL, {
        method: 'POST',
        body: JSON.stringify(course),
      })
      message.value = 'Course added successfully.'
      await loadCourses()
      return true
    } catch (err) {
      error.value = err.message
      return false
    } finally {
      loading.value = false
    }
  }

  async function deleteCourse(courseId) {
    message.value = ''
    error.value = ''
    loading.value = true

    try {
      const url = `${API_URL}/${encodeURIComponent(courseId)}`
      const result = await request(url, { method: 'DELETE' })
      message.value = result.message
      await loadCourses()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    courses,
    loading,
    message,
    error,
    loadCourses,
    addCourse,
    deleteCourse,
  }
})