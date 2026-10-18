import { createSSRApp } from 'vue';
import '@fontsource/figtree/latin-400.css';
import '@fontsource/figtree/latin-700.css';
import '@fontsource/newsreader/latin-500.css';
import '@fontsource/newsreader/latin-500-italic.css';
import './styles/tokens.css';
import App from './App.vue';

/* o HTML já vem pré-renderizado do build; aqui o Vue só assume a página */
createSSRApp(App).mount('#app');
