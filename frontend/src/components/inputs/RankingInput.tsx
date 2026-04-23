import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
  options: string[];
}

const RankingInput: React.FC<Props> = ({ value, onChange, options }) => {
  const [items, setItems] = useState<string[]>(() =>
    value.length > 0 ? value : [...options]
  );

  useEffect(() => {
    if (value.length === 0) {
      const initial = [...options];
      setItems(initial);
      onChange(initial);
    }
  }, []);

  const move = (index: number, direction: -1 | 1) => {
    const next = [...items];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    onChange(next);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {items.map((item, i) => (
        <Paper key={item} variant="outlined" sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1, gap: 1 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', minWidth: 24 }}>
            {i + 1}.
          </Typography>
          <Typography sx={{ flex: 1 }}>{item}</Typography>
          <IconButton size="small" onClick={() => move(i, -1)} disabled={i === 0}>
            <ArrowUpwardIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
            <ArrowDownwardIcon fontSize="small" />
          </IconButton>
        </Paper>
      ))}
    </Box>
  );
};

export default RankingInput;
