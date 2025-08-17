import React, { useState, useRef, useLayoutEffect } from 'react';

const tabs = ['Home', 'Profile', 'Settings'];

function useLayoutEffectPractice() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const highlightRef = useRef(null);

  useLayoutEffect(() => {
    const currentTab = tabRefs.current[activeIndex];
    const highlight = highlightRef.current;

    if (currentTab && highlight) {
      const rect = currentTab.getBoundingClientRect();
      const containerRect = currentTab.parentElement.getBoundingClientRect();

      highlight.style.left = `${rect.left - containerRect.left}px`;
      highlight.style.width = `${rect.width}px`;
    }
  }, [activeIndex]);

  return (
    <div style={{ position: 'relative', borderBottom: '2px solid #ccc', marginBottom: '20px' }}>
      <div style={{ display: 'flex', position: 'relative' }}>
        {tabs.map((tab, index) => (
          <div
            key={index}
            ref={el => tabRefs.current[index] = el}
            onClick={() => setActiveIndex(index)}
            style={{
              padding: '10px 20px',
              cursor: 'pointer',
              fontWeight: activeIndex === index ? '800' : '400',
            }}
          >
            {tab}
          </div>
        ))}
        <div
          ref={highlightRef}
          style={{
            position: 'absolute',
            bottom: 0,
            height: '4px',
            backgroundColor: 'dodgerblue',
            transition: 'left 0.2s ease, width 0.2s ease',
          }}
        />
      </div>
    </div>
  );
}

export default useLayoutEffectPractice;