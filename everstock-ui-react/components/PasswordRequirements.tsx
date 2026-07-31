type PasswordRequirementsProps = {
  password: string;
  username: string;
  email: string;
};

export function PasswordRequirements({
  password,
  username,
  email,
}: PasswordRequirementsProps) {
  if (!password) return null;

  const emailLocalPart = email.split('@')[0] ?? '';

  const requirements = [
    {
      label: '8 to 128 characters',
      isValid: password.length >= 8 && password.length <= 128,
    },
    {
      label: 'At least one uppercase letter',
      isValid: /[A-Z]/.test(password),
    },
    {
      label: 'At least one lowercase letter',
      isValid: /[a-z]/.test(password),
    },
    {
      label: 'At least one digit',
      isValid: /\d/.test(password),
    },
    {
      label: 'At least one special character',
      isValid: /[^A-Za-z0-9]/.test(password),
    },
    {
      label: 'Does not contain username or email name',
      isValid: !containsIdentity(password, username) && !containsIdentity(password, emailLocalPart),
    },
    {
      label: 'No obvious repeating or sequential pattern',
      isValid: !hasWeakPattern(password),
    },
  ];

  return (
    <div className="password-requirements">
      <p className="password-requirements__title">Password must include:</p>

      <ul>
        {requirements.map((requirement) => (
          <li
            key={requirement.label}
            className={
              requirement.isValid
                ? 'password-requirement password-requirement--valid'
                : 'password-requirement'
            }
          >
            <span>{requirement.isValid ? '✓' : '•'}</span>
            {requirement.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function containsIdentity(password: string, identity: string) {
  if (!identity || identity.length < 3) return false;

  return password.toLowerCase().includes(identity.toLowerCase().trim());
}

function hasWeakPattern(password: string) {
  const lower = password.toLowerCase();

  let repeat = 1;
  let asc = 1;
  let desc = 1;

  for (let i = 1; i < lower.length; i += 1) {
    const prev = lower.charCodeAt(i - 1);
    const curr = lower.charCodeAt(i);

    repeat = curr === prev ? repeat + 1 : 1;
    asc = curr === prev + 1 ? asc + 1 : 1;
    desc = curr === prev - 1 ? desc + 1 : 1;

    if (repeat >= 4 || asc >= 4 || desc >= 4) return true;
  }

  return false;
}