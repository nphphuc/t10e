import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CourseMap from './pages/CourseMap';
import LessonPage from './pages/LessonPage';
import ReviewPage from './pages/ReviewPage';
import PeReviewLanding from './pages/PeReviewLanding';
import TermBankLanding from './pages/TermBankLanding';
import Pru213Landing from './pages/Pru213Landing';
import Prn222Landing from './pages/Prn222Landing';
import Pmg201cLanding from './pages/Pmg201cLanding';
import Mln111Landing from './pages/Mln111Landing';
import Mln122Landing from './pages/Mln122Landing';
import Prn232Landing from './pages/Prn232Landing';
import Prm393Landing from './pages/Prm393Landing';
import Hcm202Landing from './pages/Hcm202Landing';
import Vnr202Landing from './pages/Vnr202Landing';
import Ite302cLanding from './pages/Ite302cLanding';
import PracticePage from './pages/PracticePage';
import ClassDiagramBuilderPage from './pages/ClassDiagramBuilderPage';
import ActivityBuilderPage from './pages/ActivityBuilderPage';
import PageTransition from './components/PageTransition';
import ErrorBoundary from './components/ErrorBoundary';

// LƯU Ý: KHÔNG bọc Routes trong <AnimatePresence mode="wait"> nữa — pattern đó
// là nguồn gốc bug "màn hình đen phải reload": framer-motion có bug đã biết
// khiến animation của trang mới không bao giờ start khi mount ngay sau exit.
// Overlay FoxFallTransition (thuần CSS) đã che việc swap trang tức thời rồi,
// exit fade 0.2s không ai nhìn thấy — bỏ đi không mất gì về mặt hình ảnh.
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <ErrorBoundary resetKey={location.pathname}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
        <Route path="/home" element={<PageTransition><CourseMap /></PageTransition>} />
        <Route path="/lesson/:lessonId" element={<PageTransition><LessonPage /></PageTransition>} />
        <Route path="/review/:levelId" element={<PageTransition><ReviewPage /></PageTransition>} />
        <Route path="/pe-review" element={<PageTransition><PeReviewLanding /></PageTransition>} />
        <Route path="/pe-review/class-diagram/quiz" element={<PageTransition><ReviewPage isPeReview={true} levelIdOverride="class-diagram" /></PageTransition>} />
        <Route path="/pe-review/class-diagram" element={<PageTransition><ClassDiagramBuilderPage /></PageTransition>} />
        <Route path="/pe-review/activity" element={<PageTransition><ActivityBuilderPage /></PageTransition>} />
        <Route path="/pe-review/:levelId" element={<PageTransition><ReviewPage isPeReview={true} /></PageTransition>} />
        <Route path="/term-bank" element={<PageTransition><TermBankLanding /></PageTransition>} />
        <Route path="/term-bank/:levelId" element={<PageTransition><ReviewPage isTermBank={true} /></PageTransition>} />
        <Route path="/exam" element={<PageTransition><ReviewPage isMockExam={true} /></PageTransition>} />
        <Route path="/pru213" element={<PageTransition><Pru213Landing /></PageTransition>} />
        <Route path="/pru213/:levelId" element={<PageTransition><ReviewPage isPru213={true} /></PageTransition>} />
        <Route path="/prn222" element={<PageTransition><Prn222Landing /></PageTransition>} />
        <Route path="/prn222/mix" element={<PageTransition><ReviewPage isPrn222Mix={true} /></PageTransition>} />
        <Route path="/prn222/:levelId" element={<PageTransition><ReviewPage isPrn222={true} /></PageTransition>} />
        <Route path="/pmg201c" element={<PageTransition><Pmg201cLanding /></PageTransition>} />
        <Route path="/pmg201c/mix" element={<PageTransition><ReviewPage isPmg201cMix={true} /></PageTransition>} />
        <Route path="/pmg201c/:levelId" element={<PageTransition><ReviewPage isPmg201c={true} /></PageTransition>} />
        <Route path="/mln111" element={<PageTransition><Mln111Landing /></PageTransition>} />
        <Route path="/mln111/mix" element={<PageTransition><ReviewPage isMln111Mix={true} /></PageTransition>} />
        <Route path="/mln111/:levelId" element={<PageTransition><ReviewPage isMln111={true} /></PageTransition>} />
        <Route path="/mln122" element={<PageTransition><Mln122Landing /></PageTransition>} />
        <Route path="/mln122/mix" element={<PageTransition><ReviewPage isMln122Mix={true} /></PageTransition>} />
        <Route path="/mln122/:levelId" element={<PageTransition><ReviewPage isMln122={true} /></PageTransition>} />
        <Route path="/ite302c" element={<PageTransition><Ite302cLanding /></PageTransition>} />
        <Route path="/ite302c/mix" element={<PageTransition><ReviewPage isIte302cMix={true} /></PageTransition>} />
        <Route path="/ite302c/:levelId" element={<PageTransition><ReviewPage isIte302c={true} /></PageTransition>} />
        <Route path="/vnr202" element={<PageTransition><Vnr202Landing /></PageTransition>} />
        <Route path="/vnr202/mix" element={<PageTransition><ReviewPage isVnr202Mix={true} /></PageTransition>} />
        <Route path="/vnr202/:levelId" element={<PageTransition><ReviewPage isVnr202={true} /></PageTransition>} />
        <Route path="/hcm202" element={<PageTransition><Hcm202Landing /></PageTransition>} />
        <Route path="/hcm202/mix" element={<PageTransition><ReviewPage isHcm202Mix={true} /></PageTransition>} />
        <Route path="/hcm202/:levelId" element={<PageTransition><ReviewPage isHcm202={true} /></PageTransition>} />
        <Route path="/prm393" element={<PageTransition><Prm393Landing /></PageTransition>} />
        <Route path="/prm393/mix" element={<PageTransition><ReviewPage isPrm393Mix={true} /></PageTransition>} />
        <Route path="/prm393/:levelId" element={<PageTransition><ReviewPage isPrm393={true} /></PageTransition>} />
        <Route path="/prn232" element={<PageTransition><Prn232Landing /></PageTransition>} />
        <Route path="/prn232/mix" element={<PageTransition><ReviewPage isPrn232Mix={true} /></PageTransition>} />
        <Route path="/prn232/:levelId" element={<PageTransition><ReviewPage isPrn232={true} /></PageTransition>} />
        <Route path="/practice" element={<PageTransition><PracticePage /></PageTransition>} />
      </Routes>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <BrowserRouter basename="/t10e">
      <div className="min-h-screen bg-[#0c0d0e] text-[#f3f4f6]">
        <AnimatedRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;

