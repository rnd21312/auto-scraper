import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './pages/HomePage.vue';
import AboutPage from './pages/AboutPage.vue';
import ServicesPage from './pages/ServicesPage.vue';
import PricingPage from './pages/PricingPage.vue';
import ContactPage from './pages/ContactPage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage, meta: { title: 'Scrap Metal Recycling Barrie' } },
    { path: '/services', name: 'services', component: ServicesPage, meta: { title: 'Scrap Recycling Services' } },
    { path: '/pricing', name: 'pricing', component: PricingPage, meta: { title: 'Scrap Metal Pricing' } },
    { path: '/about', name: 'about', component: AboutPage, meta: { title: 'About A&A' } },
    { path: '/contact', name: 'contact', component: ContactPage, meta: { title: 'Contact the Barrie Yard' } },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, top: 100, behavior: 'smooth' };
    return { top: 0 };
  },
});

router.afterEach((to) => {
  document.title = `${String(to.meta.title)} | A&A Autowreckers & Metals`;
});

export default router;
