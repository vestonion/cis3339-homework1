<script setup>
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useCourseStore } from '../stores/courseStore'

const courseStore = useCourseStore()
const { courses, loading, message, error } = storeToRefs(courseStore)

const newCourse = ref({
  courseId: '',
  courseName: '',
})

async function submitCourse() {
  const added = await courseStore.addCourse({ ...newCourse.value })

  if (added) {
    newCourse.value = { courseId: '', courseName: '' }
  }
}

function confirmDelete(course) {
  if (window.confirm(`Delete course ${course.courseId}?`)) {
    courseStore.deleteCourse(course.courseId)
  }
}

onMounted(courseStore.loadCourses)
</script>

<template>
  <main>
    <h1>Add a Course</h1>
    <form @submit.prevent="submitCourse">
      <label for="courseId">Course ID:</label>
      <input id="courseId" v-model.trim="newCourse.courseId" type="text" required />
      <br />

      <label for="courseName">Course Name:</label>
      <input id="courseName" v-model.trim="newCourse.courseName" type="text" required />
      <br />

      <button type="submit" :disabled="loading">Add Course</button>
    </form>

    <p v-if="loading" role="status">Loading…</p>
    <p v-if="message" role="status">{{ message }}</p>
    <p v-if="error" role="alert">{{ error }}</p>

    <h1>Courses</h1>
    <table border="1">
      <thead>
        <tr>
          <th>Course ID</th>
          <th>Course Name</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="course in courses" :key="course.courseId">
          <td>{{ course.courseId }}</td>
          <td>{{ course.courseName }}</td>
          <td>
            <button
              type="button"
              :disabled="loading"
              @click="confirmDelete(course)"
            >
              Delete
            </button>
          </td>
        </tr>
        <tr v-if="courses.length === 0">
          <td colspan="3">No courses have been added yet.</td>
        </tr>
      </tbody>
    </table>
  </main>
</template>