interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
}

export default function TextField({
  label = '',
  hint = '',
  ...restProps
}: Props) {
  return (
    <div>
      <label>
        {label && <span>{label}</span>}
        <input
          {...restProps}
          value={restProps.value}
          onChange={e => restProps.onChange?.(e)}
        />
      </label>
      {hint && <div>{hint}</div>}
    </div>
  )
}
