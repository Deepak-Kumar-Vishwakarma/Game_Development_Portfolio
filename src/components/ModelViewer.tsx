import React, { useEffect, useRef } from 'react';

interface ModelViewerProps {
  src: string;
  alt: string;
  className?: string;
  autoRotate?: boolean;
  cameraControls?: boolean;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

const ModelViewer: React.FC<ModelViewerProps> = ({ 
  src, 
  alt, 
  className = '',
  autoRotate = true,
  cameraControls = true
}) => {
  const modelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Load the model-viewer script if not already loaded
    if (!window.customElements.get('model-viewer')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      document.head.appendChild(script);
    }
  }, []);

  return (
    <model-viewer
      ref={modelRef}
      src={src}
      alt={alt}
      auto-rotate={autoRotate}
      camera-controls={cameraControls}
      className={`${className} bg-gradient-to-br from-gray-100 to-gray-200`}
      loading="eager"
      style={{
        backgroundColor: '#f3f4f6',
        borderRadius: '0.75rem',
        width: '100%',
        height: '100%',
        minHeight: '400px'
      }}
    />
  );
};

export default ModelViewer;