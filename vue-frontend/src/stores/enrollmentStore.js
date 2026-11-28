import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = 'http://localhost:3000/api'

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

export const useEnrollmentStore = defineStore('enrollments', () => {
  const students = ref([])
  const courses = ref([])
  const enrollments = ref([])
  const selectedStudentId = ref('')
  const selectedCourseId = ref('')
  const loading = ref(false)
  const message = ref('')
  const error = ref('')

  async function fetchRoster(courseId) {
    const url = `${API_URL}/enrollments?courseId=${encodeURIComponent(courseId)}`
    return request(url)
  }

  async function loadOptions() {
    error.value = ''
    loading.value = true

    try {
      const [studentList, courseList] = await Promise.all([
        request(`${API_URL}/students`),
        request(`${API_URL}/courses`),
      ])

      students.value = studentList
      courses.value = courseList

      if (!courses.value.some((course) => course.courseId === selectedCourseId.value)) {
        selectedCourseId.value = courses.value[0]?.courseId || ''
      }

      enrollments.value = selectedCourseId.value
        ? await fetchRoster(selectedCourseId.value)
        : []
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function loadRoster(courseId = selectedCourseId.value) {
    selectedCourseId.value = courseId
    message.value = ''
    error.value = ''

    if (!courseId) {
      enrollments.value = []
      return
    }

    loading.value = true

    try {
      enrollments.value = await fetchRoster(courseId)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addEnrollment() {
    message.value = ''
    error.value = ''

    if (!selectedStudentId.value || !selectedCourseId.value) {
      error.value = 'Select both a student and a course.'
      return
    }

    loading.value = true

    try {
      await request(`${API_URL}/enrollments`, {
        method: 'POST',
        body: JSON.stringify({
          studentId: selectedStudentId.value,
          courseId: selectedCourseId.value,
        }),
      })

      message.value = 'Student enrolled successfully.'
      enrollments.value = await fetchRoster(selectedCourseId.value)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    students,
    courses,
    enrollments,
    selectedStudentId,
    selectedCourseId,
    loading,
    message,
    error,
    loadOptions,
    loadRoster,
    addEnrollment,
  }
})