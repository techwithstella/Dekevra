const Button = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) => {

  const styles = {
    primary:
      "bg-brand-900 text-white hover:bg-brand-700",

    secondary:
      "bg-brand-100 text-brand-900 hover:bg-brand-200",

    outline:
      "border border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white",

    white:
      "bg-white text-brand-900 hover:bg-brand-50",
  };

  return (
    <button
      type={type}
      className={`
        inline-flex items-center justify-center
        px-6 py-3
        rounded-md
        font-medium text-sm
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-brand-700 focus:ring-offset-2
        ${styles[variant] || styles.primary}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;