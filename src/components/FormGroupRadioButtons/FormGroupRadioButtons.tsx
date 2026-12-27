import type { ReactElement } from 'react';
import { Field, useField } from 'react-final-form';

import FormRadioButton from '../FormRadioButton/FormRadioButton';

interface FormGroupRadioButtonsProps {
  name: string;
  label: string;
  disabled: boolean;
  subLabel?: string | ReactElement;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  customOnChange?: (value: string) => void;
  validate?: (value: any) => string | undefined;
}

export default function FormGroupRadioButtons({
  name,
  label,
  subLabel,
  disabled,
  options,
  customOnChange,
  validate,
}: FormGroupRadioButtonsProps) {
  const { meta } = useField(name);

  return (
    <fieldset className="mt-2 border-0 p-0">
      <legend className="text-sm text-gray-500">
        {label}
        {subLabel}
      </legend>
      <div className="flex flex-wrap gap-4">
        {options.map((option) => (
          <Field
            component={FormRadioButton}
            {...option}
            type="radio"
            key={option.value}
            name={name}
            customOnChange={customOnChange}
            disabled={option.disabled || disabled}
            validate={validate}
          />
        ))}
      </div>
      <div className="min-h-5 text-sm text-red-600">
        {meta.submitFailed && meta.invalid && meta.error}
      </div>
    </fieldset>
  );
}
