export function Container({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag
      className={`mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-10 ${className}`}
    >
      {children}
    </Tag>
  );
}
