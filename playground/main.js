import { createApp } from 'vue';
import YartuUIKit from '../index.js';
import { changeLocale } from '../locales';
import '../../yartu-frontend-v2/src/assets/icons/font-icons/yartu-icons.css';
import './playground.css';
import App from './App.vue';

const params = new URLSearchParams(location.search);
changeLocale(params.get('lang') || 'en');
document.documentElement.classList.toggle('dark', params.get('theme') === 'dark');
document.documentElement.dir = params.get('lang') === 'ar' ? 'rtl' : 'ltr';

createApp(App).use(YartuUIKit).mount('#app');
