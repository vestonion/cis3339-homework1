<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav aria-label="Main navigation">
    <RouterLink to="/">Students</RouterLink> |
    <RouterLink to="/courses">Courses</RouterLink> |
    <RouterLink to="/enrollments">Enrollments</RouterLink>
  </nav>

  <RouterView />
</template>