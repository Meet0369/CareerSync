"use client";

import { useState } from "react";
import { EDUCATION_GROUPS, isListedEducation } from "@/lib/education";

const OTHER = "__other__";

/**
 * Education level picker for UG and PG students.
 * "Other (type your UG/PG course)" reveals a text box for programmes that aren't listed.
 */
export default function EducationSelect({
  id,
  value,
  onChange,
  selectClassName,
  inputClassName,
  placeholder = "Select your UG / PG programme",
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  selectClassName: string;
  inputClassName: string;
  placeholder?: string;
}) {
  // A saved value that isn't in the list was typed in under "Other"
  const [chooseOther, setChooseOther] = useState(false);
  const isOther = chooseOther || (value !== "" && !isListedEducation(value));

  return (
    <div className="space-y-2">
      <select
        id={id}
        value={isOther ? OTHER : value}
        onChange={(e) => {
          if (e.target.value === OTHER) {
            setChooseOther(true);
            if (isListedEducation(value)) onChange("");
          } else {
            setChooseOther(false);
            onChange(e.target.value);
          }
        }}
        className={selectClassName}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {EDUCATION_GROUPS.map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </optgroup>
        ))}
        <optgroup label="Your UG / PG course isn't listed?">
          <option value={OTHER}>Other UG / PG course (type it)</option>
        </optgroup>
      </select>

      {isOther && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={120}
          autoFocus={chooseOther}
          aria-label="Your UG or PG course"
          placeholder="e.g. B.Sc Forensic Science, M.Sc Food Technology"
          className={inputClassName}
        />
      )}
    </div>
  );
}
