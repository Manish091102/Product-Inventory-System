import { useState, useRef, useEffect } from 'react';

export default function MultiSelect({
  label,
  options = [],
  value = [],
  onChange,
  placeholder = 'Select...',
  error,
  id,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = (optionId) => {
    const next = value.includes(optionId)
      ? value.filter((v) => v !== optionId)
      : [...value, optionId];
    onChange(next);
  };

  const selectedLabels = options
    .filter((o) => value.includes(o._id))
    .map((o) => o.name);

  return (
    <div className={`field multiselect ${error ? 'field--error' : ''}`} ref={ref}>
      {label && (
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <button
        type="button"
        id={id}
        className="multiselect__trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={selectedLabels.length ? '' : 'multiselect__placeholder'}>
          {selectedLabels.length ? selectedLabels.join(', ') : placeholder}
        </span>
        <span className="multiselect__arrow" aria-hidden>
          ▾
        </span>
      </button>
      {open && (
        <ul className="multiselect__dropdown" role="listbox" aria-multiselectable="true">
          {options.map((opt) => (
            <li key={opt._id} role="option" aria-selected={value.includes(opt._id)}>
              <label className="multiselect__option">
                <input
                  type="checkbox"
                  checked={value.includes(opt._id)}
                  onChange={() => toggle(opt._id)}
                />
                <span>{opt.name}</span>
              </label>
            </li>
          ))}
          {options.length === 0 && (
            <li className="multiselect__empty">No options available</li>
          )}
        </ul>
      )}
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}
