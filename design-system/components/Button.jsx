import React from "react";

const sizes = {
  sm: { padding: "0 14px", height: 34, font: "var(--fs-sm)", gap: 6, radius: "var(--radius-sm)" },
  md: { padding: "0 20px", height: 42, font: "var(--fs-base)", gap: 8, radius: "var(--radius-md)" },
  lg: { padding: "0 28px", height: 52, font: "var(--fs-md)", gap: 10, radius: "var(--radius-md)" },
};

const variants = {
  primary: {
    background: "var(--color-primary)",
    color: "var(--color-primary-contrast)",
    border: "1px solid transparent",
    "--hov-bg": "var(--color-primary-hover)",
    "--act-bg": "var(--color-primary-active)",
  },
  gold: {
    background: "var(--color-secondary)",
    color: "var(--color-secondary-contrast)",
    border: "1px solid transparent",
    "--hov-bg": "var(--color-secondary-hover)",
    "--act-bg": "var(--color-secondary-active)",
  },
  inverse: {
    background: "var(--ink-950)",
    color: "var(--ink-0)",
    border: "1px solid transparent",
    "--hov-bg": "var(--ink-800)",
    "--act-bg": "var(--ink-900)",
  },
  secondary: {
    background: "var(--ink-0)",
    color: "var(--text-strong)",
    border: "1px solid var(--border-default)",
    "--hov-bg": "var(--ink-50)",
    "--act-bg": "var(--ink-100)",
  },
  ghost: {
    background: "transparent",
    color: "var(--text-strong)",
    border: "1px solid transparent",
    "--hov-bg": "var(--ink-100)",
    "--act-bg": "var(--ink-200)",
  },
  danger: {
    background: "var(--danger)",
    color: "#fff",
    border: "1px solid transparent",
    "--hov-bg": "#cf3d42",
    "--act-bg": "#b93438",
  },
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  disabled = false,
  type = "button",
  onClick,
  style,
  ...rest
}) {
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const bg = disabled ? undefined : active ? v["--act-bg"] : hover ? v["--hov-bg"] : v.background;
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: s.gap,
        height: s.height,
        padding: s.padding,
        width: fullWidth ? "100%" : undefined,
        font: `var(--fw-semibold) ${s.font}/1 var(--font-sans)`,
        letterSpacing: "var(--ls-snug)",
        color: v.color,
        background: bg,
        border: v.border,
        borderRadius: s.radius,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transform: active && !disabled ? "translateY(1px)" : "none",
        transition: "background var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)",
        whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {leadingIcon ? <span style={{ display: "inline-flex", flexShrink: 0 }}>{leadingIcon}</span> : null}
      {children}
      {trailingIcon ? <span style={{ display: "inline-flex", flexShrink: 0 }}>{trailingIcon}</span> : null}
    </button>
  );
}
