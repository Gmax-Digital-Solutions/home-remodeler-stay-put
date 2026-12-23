"use client";

import { useId } from "react";
import { cleanNumber, fit } from "@/lib/number";
import { site } from "@/config/site";
import { setHouse } from "./store";

type Props = {
  value: string;
  label: string;
  name?: string;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
};

/** The giant house number. It is a text box: click it and type. */
export function NumberBox({ value, label, name, invalid, describedBy, className = "" }: Props) {
  const id = useId();
  const { size, width } = fit(value);
  return (
    <>
      <input
        id={id}
        name={name}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        placeholder={site.sampleNumber}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onFocus={(e) => {
          setHouse({ walking: null });
          e.target.select();
        }}
        onChange={(e) => setHouse({ number: cleanNumber(e.target.value), walking: null })}
        className={`number ${className}`}
        style={{ fontSize: `calc(var(--n) * ${size})`, width: `${width}em` }}
      />
      <label htmlFor={id} className="number-label">
        {label}
      </label>
    </>
  );
}
