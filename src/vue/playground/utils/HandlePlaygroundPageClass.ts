// Styles of the playground must be used from the first paint of a page. Later changes of the page are
// handled by the router, see .vitepress/theme/index.js.
export const updatePlaygroundPageClass = () =>
  document.body.classList.toggle('playground-page', window.location.pathname.includes('playground'));

export const handlePlaygroundPageClass = `
  document.addEventListener('DOMContentLoaded', ${updatePlaygroundPageClass.toString()});
`;
