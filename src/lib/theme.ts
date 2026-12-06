// Dark mode is global: the choice persists in localStorage, defaults to the system
// preference, and the inline script applies it before first paint so there is no flash.
export const THEME_STORAGE_KEY = 'ielts_exam_theme';

// Inline script for <head>: apply the saved or system theme before first paint
export const themeInitScript = `(function(){try{var saved=localStorage.getItem('ielts_exam_theme');var dark=saved?saved==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(dark)document.documentElement.classList.add('dark');}catch(e){}})();`;
