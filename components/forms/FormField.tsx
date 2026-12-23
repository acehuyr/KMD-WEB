import { cx } from "@/lib/cx";

const inputClass =
  "w-full border-b border-ink-soft bg-transparent py-3 text-ink placeholder:text-ink-soft focus:border-bronze focus:shadow-[0_1px_0_var(--bronze)] focus:outline-none transition-[border-color,box-shadow] duration-200";

type BaseProps = {
  label: string;
  name: string;
  required?: boolean;
  /** Lets browsers fill in details the visitor has saved. */
  autoComplete?: string;
  className?: string;
};

type FormFieldProps =
  | (BaseProps & { as?: "input"; type?: string; placeholder?: string })
  | (BaseProps & { as: "textarea"; placeholder?: string; rows?: number })
  | (BaseProps & {
      as: "select";
      options: { label: string; value: string }[];
      placeholder?: string;
    })
  | (BaseProps & { as: "file"; accept?: string });

/**
 * Flat underline-style field (no boxed or rounded input chrome) shared by the Contact and Careers forms. Polymorphic
 * over input/textarea/select/file rather than four near-duplicate
 * components.
 */
export function FormField(props: FormFieldProps) {
  const { label, name, required, autoComplete, className } = props;

  return (
    <label htmlFor={name} className={cx("form-field flex flex-col gap-2", className)}>
      <span className="field-label">
        {label}
        {required && <span className="text-ink-soft"> (required)</span>}
      </span>

      {props.as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          required={required}
          placeholder={props.placeholder}
          rows={props.rows ?? 5}
          className={cx(inputClass, "resize-y")}
        />
      ) : props.as === "select" ? (
        <select
          id={name}
          name={name}
          required={required}
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            {props.placeholder ?? "Select"}
          </option>
          {props.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : props.as === "file" ? (
        <input
          id={name}
          name={name}
          type="file"
          required={required}
          accept={props.accept}
          className={cx(
            inputClass,
            "text-ink-soft file:mr-4 file:border file:border-ink file:bg-transparent file:px-4 file:py-2 file:text-ink file:transition-colors file:duration-300 hover:file:bg-ink hover:file:text-paper"
          )}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={props.type ?? "text"}
          autoComplete={autoComplete}
          required={required}
          placeholder={props.placeholder}
          className={inputClass}
        />
      )}
    </label>
  );
}
