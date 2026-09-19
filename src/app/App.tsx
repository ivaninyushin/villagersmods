import { BrowserRouter, Route, Routes } from "react-router";
import { SiteLayout } from "../components/layout/SiteLayout";
import { LanguageProvider } from "../i18n";
import { HomePage } from "../pages/HomePage";
import { ModsPage } from "../pages/ModsPage";
import { ModPage } from "../pages/ModPage";
import { DownloadsPage } from "../pages/DownloadsPage";
import { ChangelogPage } from "../pages/ChangelogPage";
import { AboutPage } from "../pages/AboutPage";
import { SupportPage } from "../pages/SupportPage";
import { RegisterPage } from "../pages/RegisterPage";
import { NotFoundPage } from "../pages/NotFoundPage";

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/mods" element={<ModsPage />} />
            <Route path="/mods/:slug" element={<ModPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/changelog" element={<ChangelogPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
