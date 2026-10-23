import { useEffect } from 'react';

const BASE_TITLE = 'Servora - Local Service Discovery';

const useDocumentTitle = (title) => {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} | Servora` : BASE_TITLE;
    return () => {
      document.title = prev;
    };
  }, [title]);
};

export default useDocumentTitle;
