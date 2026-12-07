const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/IndexPage.vue') },
      { path: 'about', component: () => import('@/pages/AboutPage.vue') },
      { path: 'contacts', component: () => import('@/pages/ContactsPage.vue') },
      { path: 'profile', component: () => import('@/pages/ProfilePage.vue') },
      { path: 'register', component: () => import('@/pages/RegisterPage.vue') },
      { path: 'courses', component: () => import('@/pages/CoursesPage.vue') },
    ],
  },

  // Всегда оставляйте этот маршрут последним
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes
