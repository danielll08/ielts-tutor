// Dark mode is offered only inside the test rooms; the rest of the app always stays light.
export const THEME_STORAGE_KEY = 'ielts_exam_theme';

// Inline script for <head>: clears any dark class left over from older versions before first paint
export const themeInitScript = `(function(){try{document.documentElement.classList.remove('dark');localStorage.removeItem('ielts_theme');}catch(e){}})();`;
