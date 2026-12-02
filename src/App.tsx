import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutEducationSection from './components/AboutEducationSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { PROFILE } from './data/portfolioData';
import {
  clearResumePdf,
  generateStarterResumePdfBlob,
  loadResumePdf,
  saveResumePdf,
  triggerDownloadBlob,
  type StoredResume,
} from './utils/resumeStorage';

const PORTRAIT_STORAGE_KEY = 'hg_keerthana_portrait_v1';

export default function App() {
  const [customPortrait, setCustomPortrait] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PORTRAIT_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [storedResume, setStoredResume] = useState<StoredResume | null>(null);
  const [resumeObjectUrl, setResumeObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    let activeUrl: string | null = null;
    void loadResumePdf().then((record) => {
      if (!record) return;
      const blob = new Blob([record.data], { type: 'application/pdf' });
      activeUrl = URL.createObjectURL(blob);
      setStoredResume(record);
      setResumeObjectUrl(activeUrl);
    });
    return () => {
      if (activeUrl) URL.revokeObjectURL(activeUrl);
    };
  }, []);

  const handlePortraitChange = (dataUrl: string) => {
    setCustomPortrait(dataUrl);
    try {
      localStorage.setItem(PORTRAIT_STORAGE_KEY, dataUrl);
    } catch {
      // ignore storage quota errors
    }
  };

  const handlePortraitReset = () => {
    setCustomPortrait(null);
    try {
      localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleUploadResume = async (file: File) => {
    const record = await saveResumePdf(file);
    if (resumeObjectUrl) {
      URL.revokeObjectURL(resumeObjectUrl);
    }
    const blob = new Blob([record.data], { type: 'application/pdf' });
    setStoredResume(record);
    setResumeObjectUrl(URL.createObjectURL(blob));
  };

  const handleRemoveResume = async () => {
    await clearResumePdf();
    if (resumeObjectUrl) {
      URL.revokeObjectURL(resumeObjectUrl);
    }
    setStoredResume(null);
    setResumeObjectUrl(null);
  };

  const handleDownloadResume = () => {
    if (storedResume) {
      const blob = new Blob([storedResume.data], { type: 'application/pdf' });
      triggerDownloadBlob(blob, storedResume.fileName || 'HG_Keerthana_Resume.pdf');
    } else {
      const starterPdf = generateStarterResumePdfBlob();
      triggerDownloadBlob(starterPdf, 'HG_Keerthana_Resume.pdf');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection
          portraitSrc={customPortrait || PROFILE.defaultPortrait}
          isCustomPortrait={Boolean(customPortrait)}
          onPortraitChange={handlePortraitChange}
          onPortraitReset={handlePortraitReset}
          onDownloadResume={handleDownloadResume}
          hasCustomResume={Boolean(storedResume)}
        />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection
          storedResume={storedResume}
          resumeObjectUrl={resumeObjectUrl}
          onUploadResume={handleUploadResume}
          onRemoveResume={handleRemoveResume}
          onDownloadResume={handleDownloadResume}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
