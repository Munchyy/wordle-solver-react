import React, { useState } from 'react';
import { Button, TextInput, Grid, createStyles } from '@mantine/core';
import { useDebouncedValue, useFocusTrap } from '@mantine/hooks';
import WordleCell from './WordleCell';
import WordList from './WordList';

const useStyles = createStyles(() => ({
  inputGroup: {
    display: 'flex',
    gap: '12px',
  },
  greyInput: {
    flex: 10,
  },
  padder: {
    padding: '12px',
  }
}));

const WordleSolver = () => {
  const { classes } = useStyles()
  const focusTrapRef = useFocusTrap();

  const [indexToFocus, setIndexToFocus] = useState(0);
  const [input, setInput] = useState(['', '', '', '', '']);

  const [yellows, setYellows] = useState('');
  const [debouncedYellow] = useDebouncedValue(yellows, 200);

  const [greys, setGreys] = useState('');
  const [debouncedGrey] = useDebouncedValue(greys, 200);

  const resetState = () => {
    setInput(['', '', '', '', '']);
    setIndexToFocus(0);
    setYellows('');
    setGreys('');
  }
  const onTextInput = (index, value) => {
    const updated = [...input];
    updated[index] = value || ' ';
    if (index < 4) {
      setIndexToFocus(index + 1);
    }
    setInput(updated);
  }

  return (
    <form ref={focusTrapRef} autocomplete="off">
      <div className={classes.padder}>
        <Grid>
          <WordleCell value={input} setValue={onTextInput} index={0} indexToFocus={indexToFocus} />
          <WordleCell value={input} setValue={onTextInput} index={1} indexToFocus={indexToFocus} />
          <WordleCell value={input} setValue={onTextInput} index={2} indexToFocus={indexToFocus} />
          <WordleCell value={input} setValue={onTextInput} index={3} indexToFocus={indexToFocus} />
          <WordleCell value={input} setValue={onTextInput} index={4} indexToFocus={indexToFocus} />
          <Grid.Col xs={2} md={1}>
            <Button onClick={resetState}>reset</Button>
          </Grid.Col>
        </Grid>
      </div>
      <Grid>
        <Grid.Col xs={12} md={6}>
          <TextInput className={classes.greyInput} label="Yellows" value={yellows} onChange={({ target: { value } }) => setYellows(value)} />
        </Grid.Col>
        <Grid.Col xs={12} md={6}>
          <TextInput className={classes.greyInput} label="Greys" value={greys} onChange={({ target: { value } }) => setGreys(value)} />
        </Grid.Col>
      </Grid>
      <WordList wordInput={input} greys={debouncedGrey.split('')} yellows={debouncedYellow.split('')} />
    </form>
  )
}

export default WordleSolver;