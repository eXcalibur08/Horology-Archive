import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ExpressionType,
  PageRoute,
  WATCH_STUDIES,
  WatchStudy,
} from './data/homepageCatalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { HomePage } from './pages/HomePage';
import { WatchesPage } from './pages/WatchesPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { WatchDetailPage } from './pages/WatchDetailPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { JournalPage } from './pages/JournalPage';
import { SupportPage } from './pages/SupportPage';

interface RouteState {
  page: PageRoute;
  watchId?: string;
}

function parseHash(): RouteState {
  if (typeof window === 'undefined') return { page: 'home' };
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'home' };
  if (raw.startsWith('watch/')) {
    const id = raw.slice('watch/'.length);
    const exists = WATCH_STUDIES.some((w) => w.id === id);
    return exists ? { page: 'watch-detail', watchId: id } : { page: 'watches' };
  }
  if (
    raw === 'watches' ||
    raw === 'collections' ||
    raw === 'our-story' ||
    raw === 'journal' ||
    raw === 'support'
  ) {
    return { page: raw };
  }
  return { page: 'home' };
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [watchesInitialExpression, setWatchesInitialExpression] = useState<
    ExpressionType | 'All'
  >('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute, watchId?: string) => {
    const nextHash =
      page === 'home'
        ? '#/'
        : page === 'watch-detail' && watchId
          ? `#/watch/${watchId}`
          : `#/${page}`;

    if (page !== 'watches') {
      setWatchesInitialExpression('All');
    }

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page, watchId });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const browseExpression = useCallback(
    (expression: ExpressionType) => {
      setWatchesInitialExpression(expression);
      navigate('watches');
    },
    [navigate],
  );

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const addToBag = useCallback((study: WatchStudy) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.study.id === study.id);
      if (existing) {
        return prev.map((item) =>
          item.study.id === study.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { study, quantity: 1 }];
    });
  }, []);

  const updateBagQuantity = useCallback((id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.study.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromBag = useCallback((id: string) => {
    setBagItems((prev) => prev.filter((item) => item.study.id !== id));
  }, []);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems],
  );

  const activeWatch = useMemo(
    () =>
      WATCH_STUDIES.find((w) => w.id === route.watchId) ?? WATCH_STUDIES[0],
    [route.watchId],
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#101112] text-[#F4F1EA]">
      <Header
        currentPage={route.page}
        bagCount={bagCount}
        onNavigate={(p) => navigate(p)}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onBrowseExpression={browseExpression}
          />
        )}

        {route.page === 'watches' && (
          <WatchesPage
            key={watchesInitialExpression}
            initialExpression={watchesInitialExpression}
            savedIds={savedIds}
            bagItems={bagItems}
            onNavigate={navigate}
            onToggleSave={toggleSave}
            onAddToBag={addToBag}
            onOpenBag={() => setIsBagOpen(true)}
          />
        )}

        {route.page === 'collections' && (
          <CollectionsPage
            onNavigate={navigate}
            onBrowseExpression={browseExpression}
          />
        )}

        {route.page === 'watch-detail' && (
          <WatchDetailPage
            key={activeWatch.id}
            study={activeWatch}
            isSaved={savedIds.includes(activeWatch.id)}
            bagItems={bagItems}
            onNavigate={navigate}
            onToggleSave={toggleSave}
            onAddToBag={addToBag}
            onOpenBag={() => setIsBagOpen(true)}
          />
        )}

        {route.page === 'our-story' && <OurStoryPage onNavigate={navigate} />}

        {route.page === 'journal' && <JournalPage />}

        {route.page === 'support' && <SupportPage />}
      </main>

      <Footer onNavigate={(p) => navigate(p)} />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={updateBagQuantity}
        onRemoveItem={removeFromBag}
      />
    </div>
  );
}

export default App;
