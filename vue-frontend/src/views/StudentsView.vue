<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useStudentStore } from '../stores/studentStore'

const studentStore = useStudentStore()
const { student, loading, message, error } = storeToRefs(studentStore)

const searchName = ref('')
const newStudent = ref({
  name: '',
  id: '',
  phone: '',
  zip: '',
})

async function submitAdd() {
  const added = await studentStore.addStudent({ ...newStudent.value })

  if (added) {
    newStudent.value = { name: '', id: '', phone: '', zip: '' }
  }
}

function confirmDelete() {
  if (student.value && window.confirm(`Delete student ${student.value.name}?`)) {
    studentStore.deleteStudent(student.value.studentId)
  }
}
</script>

<template>
  <main>
    <h1>Search for a Student</h1>
    <form @submit.prevent="studentStore.searchStudent(searchName)">
      <label for="studentName">Student Name:</label>
      <input id="studentName" v-model.trim="searchName" type="text" required />
      <button type="submit" :disabled="loading">Search</button>
    </form>

    <h1>Add a Student</h1>
    <form @submit.prevent="submitAdd">
      <label for="addName">Name:</label>
      <input id="addName" v-model.trim="newStudent.name" type="text" required />
      <br />

      <label for="addId">ID:</label>
      <input id="addId" v-model.trim="newStudent.id" type="text" required />
      <br />

      <label for="addPhone">Phone:</label>
      <input id="addPhone" v-model.trim="newStudent.phone" type="tel" required />
      <br />

      <label for="addZip">Zip:</label>
      <input id="addZip" v-model.trim="newStudent.zip" type="text" required />
      <br />

      <button type="submit" :disabled="loading">Add Student</button>
    </form>

    <p v-if="loading" role="status">Loading…</p>
    <p v-if="message" role="status">{{ message }}</p>
    <p v-if="error" role="alert">{{ error }}</p>

    <h2>Result:</h2>
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>ID</th>
          <th>Phone</th>
          <th>Zip</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="student">
          <td>{{ student.name }}</td>
          <td>{{ student.studentId }}</td>
          <td>{{ student.phone }}</td>
          <td>{{ student.zip }}</td>
          <td>
            <button type="button" :disabled="loading" @click="confirmDelete">
              Delete
            </button>
          </td>
        </tr>
        <tr v-else>
          <td colspan="5">Search for a student to see the result.</td>
        </tr>
      </tbody>
    </table>
  </main>
</template>