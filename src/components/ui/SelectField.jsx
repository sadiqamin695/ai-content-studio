import FormField from './FormField';

const selectClassName =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400';

function SelectField({
  id,
  label,
  options,
  registration,
  error,
  disabled = false,
}) {
  return (
    <FormField label={label} htmlFor={id} error={error}>
      <select
        id={id}
        className={selectClassName}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        {...registration}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}

export default SelectField;
