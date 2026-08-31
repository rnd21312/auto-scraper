import { createRouter, createWebHistory } from 'vue-router';
import WhatWeBuyPage from './pages/WhatWeBuyPage.vue';
import WhoWeServePage from './pages/WhoWeServePage.vue';
import ServicesPage from './pages/ServicesPage.vue';
import ServiceAreasPage from './pages/ServiceAreasPage.vue';
import AboutPage from './pages/AboutPage.vue';
import ContactPage from './pages/ContactPage.vue';
import PricingPage from './pages/PricingPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', name: 'home', component: { template: '<div />' }, meta: { title: 'A&A Autowreckers & Metals | Scrap Metal Recycling Barrie' } },
    { path: '/pricing', name: 'pricing', component: PricingPage, meta: { title: 'Scrap Metal Pricing | A&A Barrie' } },
    { path: '/what-we-buy', name: 'what-we-buy', component: WhatWeBuyPage, meta: { title: 'What We Buy | A&A Autowreckers & Metals' } },
    { path: '/who-we-serve', name: 'who-we-serve', component: WhoWeServePage, meta: { title: 'Who We Serve | A&A Autowreckers & Metals' } },
    { path: '/services', name: 'services', component: ServicesPage, meta: { title: 'Scrap Metal Services | A&A Barrie' } },
    { path: '/service-areas', name: 'service-areas', component: ServiceAreasPage, meta: { title: 'Simcoe County Service Areas | A&A Barrie' } },
    { path: '/about', name: 'about', component: AboutPage, meta: { title: 'About A&A Autowreckers & Metals' } },
    { path: '/contact', name: 'contact', component: ContactPage, meta: { title: 'Contact A&A Autowreckers & Metals' } },
  ],
});

router.afterEach((to) => { document.title = String(to.meta.title ?? 'A&A Autowreckers & Metals'); });
