import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import { useContext } from 'react';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import UseState from './pages/useState';
import UseEffect from './pages/useEffect';
import UseRef from './pages/useRef';
import UseLayoutEffect from './pages/useLayoutEffect';
import UserPostViewer from './pages/useCallback';
import PostStatistics from './pages/useMemo';

function AppWrapper() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}

function App() {
  const { theme } = useContext(ThemeContext);

  const appStyle = {
    backgroundColor: theme === 'dark' ? '#121212' : '#f0f0f0',
    color: theme === 'dark' ? '#fff' : '#000',
    minHeight: '100vh',
    transition: 'all 0.3s',
  };

  return (
    <div style={appStyle}>
      <Router>
        <Navbar />
        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/usestate" element={<UseState />} />
            <Route path="/useeffect" element={<UseEffect />} />
            <Route path="/useref" element={<UseRef />} />
            <Route path="/uselayouteffect" element={<UseLayoutEffect />} />
            <Route path="/usecallback" element={<UserPostViewer />} />
            <Route path="/usememo" element={<PostStatistics />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default AppWrapper;
