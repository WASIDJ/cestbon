<script setup lang="ts">
const { data: posts } = await useAsyncData('blog-posts', () =>
  queryCollection('blog').order('date', 'DESC').all()
)
</script>

<template>
  <main>
    <h1>Blog</h1>

    <article v-for="post in posts" :key="post.path">
      <NuxtLink :to="post.path">
        <h2>{{ post.title }}</h2>
      </NuxtLink>
      <p>{{ post.description }}</p>
    </article>
  </main>
</template>
