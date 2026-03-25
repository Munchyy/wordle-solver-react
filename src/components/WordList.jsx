import React, { useMemo } from 'react';
import { List, createStyles } from '@mantine/core'
import dictionary from '../words.json';
import { getLetterCounts, getBestGuess } from '../utils/wordFiltering';

const DISPLAY_LIMIT = 20;

const useStyles = createStyles(() => ({
  boldText: {
    fontWeight: 'bold'
  }
}));

const WordList = ({ wordInput, greys, yellows }) => {
  const { classes } = useStyles();
  const selectedWord = wordInput.map(w => w.trim() ? w : '_').join(' ');
  const filteredWords = useMemo(() => {
    const uniqGreys = [...new Set(greys)];
    const uniqYellows = [...new Set(yellows)];

    const indexesToCheck = wordInput
      .map((word, i) => ({ word, i }))
      .filter(({ word }) => !!word.trim())
      .map(({ i }) => i)

    return dictionary.filter(dictItem => {
      if (uniqGreys.length > 0) {
        if (uniqGreys.some(grey => dictItem.toLowerCase().includes(grey))) {
          return false;
        }
      }
      if (uniqYellows.some(yellow => !dictItem.toLowerCase().includes(yellow))) {
        return false;
      }
      const unMatch = indexesToCheck.some(index => dictItem[index].toLowerCase() !== wordInput[index].toLowerCase())
      return !unMatch;
    })

  }, [selectedWord, greys])

  const { mostCommonLetter, nextGuess } = useMemo(() => {
    const counts = getLetterCounts(filteredWords, selectedWord.concat(yellows));
    const ng = getBestGuess(filteredWords, counts);
    return { mostCommonLetter: counts.max, nextGuess: ng };
  }, [filteredWords, selectedWord, yellows]);


  return (
    <>
      <p>Selected Word: {selectedWord.toUpperCase()}</p>
      <p>Most common letter: <span className={classes.boldText}>{mostCommonLetter.toUpperCase()}</span></p>
      <p>Best next guess:  <span className={classes.boldText}>{nextGuess}</span></p>
      <p>{filteredWords.length} results </p>
      <List>
        {filteredWords.slice(0, DISPLAY_LIMIT).map(word => <List.Item key={word}>{word}</List.Item>)}
      </List>
      {filteredWords.length > DISPLAY_LIMIT && <p>({filteredWords.length - DISPLAY_LIMIT} words hidden)</p>}
    </>
  );
}

export default WordList;