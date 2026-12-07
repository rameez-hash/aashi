'use client';

import { useEffect, useId, useRef, useState } from 'react';

const OPTIONS = [
  { value: 'chandeliers', label: 'Chandeliers' },
  { value: 'pendants', label: 'Pendant Lights' },
  { value: 'wall', label: 'Wall Sconces' },
  { value: 'outdoor', label: 'Outdoor / Garden' },
  { value: 'commercial', label: 'Commercial / LED' },
  { value: 'lamps', label: 'Table / Floor Lamps' },
  { value: 'consultation', label: 'Home Consultation' },
  { value: 'other', label: 'Other' },
];

export default function InterestSelect() {
  const listId = useId();
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');

  const selected = OPTIONS.find((o) => o.value === value);
  const placeholder = 'What are you looking for?';

  useEffect(() => {
    const form = rootRef.current?.closest('form') || document.getElementById('contactForm');
    const onReset = () => {
      setValue('');
      setOpen(false);
    };
    const onDocClick = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    form?.addEventListener('reset', onReset);
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onEscape);
    return () => {
      form?.removeEventListener('reset', onReset);
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const choose = (next) => {
    setValue(next);
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={`custom-select${open ? ' is-open' : ''}${!selected ? ' is-placeholder' : ''}`}
    >
      <input type="hidden" name="interest" value={value} />
      <button
        type="button"
        id="interest"
        className="custom-select__trigger"
        aria-labelledby="interest-label"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{selected?.label ?? placeholder}</span>
        <i className="fa-solid fa-chevron-down" aria-hidden="true" />
      </button>
      <ul id={listId} className="custom-select__menu" role="listbox" hidden={!open}>
        {OPTIONS.map((opt) => {
          const isActive = value === opt.value;
          return (
            <li key={opt.value} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={isActive}
                className={`custom-select__option${isActive ? ' is-active' : ''}`}
                onClick={() => choose(opt.value)}
              >
                {opt.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}