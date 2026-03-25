import React from 'react';
import { TextInput, Grid } from '@mantine/core';

const WordleCell = ({ index, value, setValue, indexToFocus }) => {
  const textElement = React.useRef(null);
  const onChange = ({ target: { value } }) => {
    setValue(index, value.length <= 1 ? value : value[value.length - 1])
  }

  React.useEffect(() => {
    if (index === indexToFocus) {
      textElement?.current.focus();
    }
  }, [indexToFocus])

  return (
    <Grid.Col xs={2} md={1}>
      <TextInput ref={textElement} value={value[index].trim()} onChange={onChange} />
    </Grid.Col>
  )
}

export default WordleCell;