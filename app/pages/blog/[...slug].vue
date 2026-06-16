<script setup lang="ts">
const route = useRoute()
const slug = Array.isArray(route.params.slug)
  ? route.params.slug.join('/')
  : route.params.slug

const { data: post } = await useAsyncData(`blog-${route.path}`, async () => {
  const posts = await queryCollection('blog').all()

  return posts.find((item) =>
    item.path === route.path ||
    item.stem === `blog/${slug}` ||
    item.stem === slug
  )
})

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found',
    fatal: true,
  })
}
</script>

<template>
  <main>
    <NuxtLink to="/blog">Back to Blog</NuxtLink>
    <ContentRenderer v-if="post" :value="post" />
  </main>
</template>
