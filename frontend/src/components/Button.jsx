export default function Button({
  variant = 'primary',
  size = 'default',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  loadingLabel,
  children,
  ...props
}) {
  const sizeClass = size === 'sm' ? 'btn-sm' : '';
  const loadingClass = loading ? 'is-loading' : '';
  const classes = ['btn', `btn-${variant}`, sizeClass, loadingClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <span className="btn-label-stack">
          <span className="btn-label-idle" aria-hidden="true">
            {children}
          </span>
          <span className="btn-loading-indicator">
            <span className="btn-spinner" aria-hidden="true" />
            {loadingLabel ? <span className="sr-only">{loadingLabel}</span> : null}
          </span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
