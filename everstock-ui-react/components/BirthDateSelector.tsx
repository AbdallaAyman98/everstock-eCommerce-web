import { useEffect, useMemo, useState } from 'react';

type BirthDateSelectorProps = {
  value: string;
  onChange: (value: string) => void;
};

const MONTHS = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
];

const CURRENT_YEAR = new Date().getFullYear();
const MIN_AGE = 13;
const MAX_AGE = 100;

const AUTOMATION_IDS = {
  root: 'bdx-rg-8f2k1',
  label: 'bdx-lb-4n9q7',
  hiddenInput: 'bdx-in-h6v3p',
  selectsWrapper: 'bdx-wr-2m8z5',
  daySelect: 'bdx-sl-d9k4x',
  monthSelect: 'bdx-sl-m3p7v',
  yearSelect: 'bdx-sl-y5q8n',
  dayOption: 'bdx-op-d1',
  monthOption: 'bdx-op-m2',
  yearOption: 'bdx-op-y3',
  preview: 'bdx-pr-7c2s9',
} as const;

const YEARS = Array.from(
  { length: MAX_AGE - MIN_AGE + 1 },
  (_, index) => CURRENT_YEAR - MIN_AGE - index
);

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

function formatDate(year: string, month: string, day: string) {
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

function parseDate(value: string) {
  const [year, month, day] = value.split('-');

  return {
    year: year || '',
    month: month ? String(Number(month)) : '',
    day: day ? String(Number(day)) : '',
  };
}

export function BirthDateSelector({
  value,
  onChange,
}: BirthDateSelectorProps) {
  const parsedDate = parseDate(value);

  const [year, setYear] = useState(parsedDate.year);
  const [month, setMonth] = useState(parsedDate.month);
  const [day, setDay] = useState(parsedDate.day);

  const days = useMemo(() => {
    if (!year || !month) {
      return Array.from({ length: 31 }, (_, index) => index + 1);
    }

    const daysInMonth = getDaysInMonth(Number(year), Number(month));

    return Array.from(
      { length: daysInMonth },
      (_, index) => index + 1
    );
  }, [year, month]);

  useEffect(() => {
    if (!year || !month || !day) {
      return;
    }

    const maxDay = getDaysInMonth(Number(year), Number(month));
    const safeDay = Math.min(Number(day), maxDay).toString();

    if (safeDay !== day) {
      setDay(safeDay);
      return;
    }

    onChange(formatDate(year, month, safeDay));
  }, [year, month, day, onChange]);

  return (
    <div
      className="register-field register-date-field"
      data-automation-id={AUTOMATION_IDS.root}
      data-qa="birth-date-selector"
    >
      <label
        htmlFor="birthDate"
        data-automation-id={AUTOMATION_IDS.label}
      >
        Birth Date
      </label>

      <input
        id="birthDate"
        name="birthDate"
        type="hidden"
        value={value}
        readOnly
        data-automation-id={AUTOMATION_IDS.hiddenInput}
        data-qa="birth-date-hidden-input"
      />

      <div
        className="birth-date-selects"
        data-automation-id={AUTOMATION_IDS.selectsWrapper}
        data-qa="birth-date-selects"
      >
        <select
          value={day}
          onChange={(event) => setDay(event.target.value)}
          data-automation-id={AUTOMATION_IDS.daySelect}
          data-qa="birth-date-day-select"
          aria-label="Birth day"
        >
          <option value="">Day</option>

          {days.map((dayValue) => (
            <option
              key={dayValue}
              value={dayValue}
              data-automation-id={`${AUTOMATION_IDS.dayOption}-${dayValue}`}
              data-qa="birth-date-day-option"
            >
              {dayValue}
            </option>
          ))}
        </select>

        <select
          value={month}
          onChange={(event) => setMonth(event.target.value)}
          data-automation-id={AUTOMATION_IDS.monthSelect}
          data-qa="birth-date-month-select"
          aria-label="Birth month"
        >
          <option value="">Month</option>

          {MONTHS.map((monthName, index) => (
            <option
              key={monthName}
              value={index + 1}
              data-automation-id={`${AUTOMATION_IDS.monthOption}-${index + 1}`}
              data-qa="birth-date-month-option"
            >
              {monthName}
            </option>
          ))}
        </select>

        <select
          value={year}
          onChange={(event) => setYear(event.target.value)}
          data-automation-id={AUTOMATION_IDS.yearSelect}
          data-qa="birth-date-year-select"
          aria-label="Birth year"
        >
          <option value="">Year</option>

          {YEARS.map((yearValue) => (
            <option
              key={yearValue}
              value={yearValue}
              data-automation-id={`${AUTOMATION_IDS.yearOption}-${yearValue}`}
              data-qa="birth-date-year-option"
            >
              {yearValue}
            </option>
          ))}
        </select>
      </div>

      <p
        className="birth-date-preview"
        data-automation-id={AUTOMATION_IDS.preview}
        data-qa="birth-date-preview"
      >
        {value || 'Select your full birth date'}
      </p>
    </div>
  );
}