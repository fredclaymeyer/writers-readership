import React from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { Face, faces, FONT_FAMILIES } from '../../../../../../documents/blocks/helpers/fontFamily';

type NullableProps = {
  label: string;
  onChange: (value: null | string) => void;
  defaultValue: null | string;
  layout?: boolean;
};
const inherit = { label: 'Match email settings', key: '', value: 'inherit', group: 'Email fonts' };
const blockOptions = [inherit, ...FONT_FAMILIES];

export function NullableFontFamily({ label, onChange, defaultValue, layout }: NullableProps) {
  const [limit, setLimit] = React.useState(60);
  const selected = faces.get(defaultValue ?? '') ?? (layout ? faces.get('MODERN_SANS')! : inherit);
  return (
    <Autocomplete<Face, false, true>
      options={layout ? FONT_FAMILIES : blockOptions}
      value={selected}
      onInputChange={() => setLimit(60)}
      filterOptions={(options, {inputValue}) => {
        const search = inputValue.trim().toLowerCase();
        return options.filter(face => face.label.toLowerCase().includes(search)).slice(0, limit);
      }}
      ListboxProps={{ onScroll: event => {
        const list = event.currentTarget;
        if (list.scrollHeight - list.scrollTop - list.clientHeight < 100) {
          setLimit(count => Math.min(FONT_FAMILIES.length + 1, count + 60));
        }
      } }}
      groupBy={f => f.group}
      disableClearable
      selectOnFocus
      openOnFocus
      autoHighlight
      fullWidth
      onChange={(_, face) => onChange(face.key || null)}
      renderOption={(props, face) => (
        <li {...props} key={face.key} style={{ fontFamily: face.value }}>{face.label}</li>
      )}
      renderInput={params => (
        <TextField {...params} label={label} variant="standard" placeholder="Search fonts"
          helperText={selected.fallback
            ? 'Inboxes without web fonts will use ' + selected.fallback + ' or a similar font.'
            : 'Search email fonts and Google Fonts.'} />
      )}
    />
  );
}
