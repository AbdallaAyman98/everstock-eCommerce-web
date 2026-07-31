type Requirement = {
  label: string;
  isValid: boolean;
};

type FormFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  requirements?: Requirement[];
};

export function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  requirements = [],
}: FormFieldProps) {
  return (
    <div className="register-field">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      />

      {requirements.length > 0 && value && (
        <div className="field-requirements">
          <p>Requirements:</p>

          <ul>
            {requirements.map((requirement) => (
              <li
                key={requirement.label}
                className={requirement.isValid ? 'valid' : ''}
              >
                {requirement.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}