import { Box, useColorMode } from '@chakra-ui/react'
import { useEffect } from 'react';
import { AllRoutes } from './Components/AllRoutes';
import { Footer } from './Components/Footer/Footer';
import { Navbar } from './Components/Navbar/Navbar'
import { ScrollToTop } from './Components/ScrollToTop';

function App() {
  const { colorMode, setColorMode } = useColorMode();

  // the whole site is dark only
  useEffect(() => {
    if (colorMode !== 'dark') {
      setColorMode('dark');
    }
  }, [colorMode]);

  return (
    <Box w='100%' overflowX='hidden' minH='100vh'>
      <ScrollToTop />
      <Navbar />
      <AllRoutes />
      <Footer />
    </Box>
  )
}

export default App
