/* Pré-renderização: o HTML da página sai pronto do build, então o texto
   aparece antes do JavaScript carregar (melhor LCP no celular). */
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import App from './App.vue';

export async function render() {
  return renderToString(createSSRApp(App));
}
