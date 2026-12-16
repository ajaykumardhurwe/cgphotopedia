import { useCallback, useState } from 'react';
import Header from '@/components/Header';
import BottomTabs, { type TabId } from '@/components/BottomTabs';
import Home from '@/pages/Home';
import OurWork from '@/pages/OurWork';
import Post from '@/pages/Post';
import PostsBoard from '@/pages/PostsBoard';
import Services from '@/pages/Services';
import Editors from '@/pages/Editors';
import CameraRent from '@/pages/CameraRent';
import Photographers from '@/pages/Photographers';
import ShortFilms from '@/pages/ShortFilms';
import More from '@/pages/More';
import { useTheme } from '@/hooks/useTheme';
import { useLangState } from '@/hooks/useLangState';
import { LangContext } from '@/data/i18n';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLangState();
  const [tab, setTab] = useState<TabId>('home');

  const navigate = useCallback((next: TabId) => {
    setTab(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <LangContext.Provider value={{ lang }}>
      <div className="min-h-screen flex flex-col">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="flex-1 max-w-2xl w-full mx-auto pb-20">
          {tab === 'home' && <Home onNavigate={navigate} />}
          {tab === 'work' && <OurWork />}
          {tab === 'post' && <Post onNavigate={navigate} />}
          {tab === 'posts' && <PostsBoard />}
          {tab === 'services' && <Services />}
          {tab === 'editors' && <Editors />}
          {tab === 'rent' && <CameraRent />}
          {tab === 'photographers' && <Photographers />}
          {tab === 'films' && <ShortFilms />}
          {tab === 'more' && <More theme={theme} onToggleTheme={toggleTheme} onNavigate={navigate} />}
        </main>
        <BottomTabs active={tab} onChange={navigate} />
      </div>
    </LangContext.Provider>
  );
}
