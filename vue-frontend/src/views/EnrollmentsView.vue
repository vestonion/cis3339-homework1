<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useEnrollmentStore } from '../stores/enrollmentStore'

const enrollmentStore = useEnrollmentStore()
const {
  students,
  courses,
  enrollments,
  selectedStudentId,
  selectedCourseId,
  loading,
  message,
  error,
} = storeToRefs(enrollmentStore)

onMounted(enrollmentStore.loadOptions)
</script>

<template>
  <main>
    <h1>Enroll a Student</h1>
    <form @submit.prevent="enrollmentStore.addEnrollment">
      <label for="enrollStudent">Student:</label>
      <select id="enrollStudent" v-model="selectedStudentId" required>
        <option disabled value="">Select a student</option>
        <option
          v-for="student in students"
          :key="student.studentId"
          :value="student.studentId"
        >
          {{ student.name }} ({{ student.studentId }})
        </option>
      </select>
      <br />

      <label for="enrollCourse">Course:</label>
      <select
        id="enrollCourse"
        v-model="selectedCourseId"
        required
        @change="enrollmentStore.loadRoster()"
      >
        <option disabled value="">Select a course</option>
        <option
          v-for="course in courses"
          :key="course.courseId"
          :value="course.courseId"
        >
          {{ course.courseId }} — {{ course.courseName }}
        </option>
      </select>
      <br />

      <button type="submit" :disabled="loading || students.length === 0 || courses.length === 0">
        Enroll Student
      </button>
    </form>

    <p v-if="loading" role="status">Loading…</p>
    <p v-if="message" role="status">{{ message }}</p>
    <p v-if="error" role="alert">{{ error }}</p>

    <h1>Students Enrolled in Selected Course</h1>
    <p v-if="students.length === 0">Add students before creating enrollments.</p>
    <p v-else-if="courses.length === 0">Add courses before creating enrollments.</p>

    <table border="1">
      <thead>
        <tr>
          <th>Student ID</th>
          <th>Name</th>
          <th>Phone</th>
          <th>Zip</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="enrollment in enrollments" :key="enrollment._id">
          <td>{{ enrollment.student.studentId }}</td>
          <td>{{ enrollment.student.name }}</td>
          <td>{{ enrollment.student.phone }}</td>
          <td>{{ enrollment.student.zip }}</td>
        </tr>
        <tr v-if="enrollments.length === 0">
          <td colspan="4">No students are enrolled in this course yet.</td>
        </tr>
      </tbody>
    </table>
  </main>
</template>