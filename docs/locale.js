const language = navigator.language.toLowerCase();
const path = window.location.pathname;

if (language.startsWith("cs") && !path.startsWith("/cs/") && path !== "/cs") {
    window.location.replace(`/cs${path}${window.location.search}${window.location.hash}`);
}
