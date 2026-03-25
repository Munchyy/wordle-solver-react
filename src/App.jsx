import React, { useState } from 'react';
import { Container } from '@mantine/core';
import { MantineProvider, ColorSchemeProvider, AppShell, Header } from '@mantine/core';
import WordleSolver from './components/WordleSolver';
import SchemeToggle from './components/SchemeToggle';

const theme = {
  breakpoints: {
    xs: 250,
  }
}

function App() {

  const [colorScheme, setColorScheme] = useState('dark');
  const toggleColorScheme = () =>
    setColorScheme((colorScheme === 'dark' ? 'light' : 'dark'));

  return (
    <ColorSchemeProvider colorScheme={colorScheme} toggleColorScheme={toggleColorScheme}>
      <MantineProvider
        withGlobalStyles
        withNormalizeCSS
        theme={{ colorScheme, ...theme }}
      >
        <AppShell
          padding="md"
          header={<Header height={60} p="xs"><SchemeToggle /></Header>}
          styles={(theme) => ({
            main: { backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[8] : theme.colors.gray[0] },
          })}
        >
          <Container>
            <WordleSolver />
          </Container>
        </AppShell>
      </MantineProvider>
    </ColorSchemeProvider>
  );
}

export default App;