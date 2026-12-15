import { createRoot } from "react-dom/client";
import { HashRouter  } from "react-router-dom";
import Loader from "./components/Loader";
import App from "./App";

const KNOWN_PREFIXES = ["/dashboard", "/projets", "/profil"];

function normalizePath(rawPath, base = "/") {
    const withoutBase = rawPath.startsWith(base)
        ? rawPath.slice(base.length)
        : rawPath;
    return "/" + withoutBase.replace(/^\/+/, "");
}

function isKnownRoute(path) {
    return KNOWN_PREFIXES.some(
        (prefix) => path === prefix || path.startsWith(`${prefix}/`)
    );
}

function redirectToHash() {
    const { pathname, search, hash } = window.location;

    if (hash) {
        sessionStorage.removeItem("redirect");
        return;
    }

    const storedRedirect = sessionStorage.getItem("redirect");
    sessionStorage.removeItem("redirect");
    sessionStorage.removeItem("redirected");

    const candidate = normalizePath(storedRedirect || pathname, "/");

    if (candidate !== "/" && isKnownRoute(candidate)) {
        window.location.replace(`/#${candidate}${search}`);
    }
}

redirectToHash();

createRoot(document.getElementById("root")).render(
    <HashRouter>
        <Loader />
        <App />
    </HashRouter>
);