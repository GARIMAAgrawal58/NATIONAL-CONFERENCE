export default function StatusBadge({ children, tone }) {
  const value = tone || String(children).toLowerCase().replaceAll(' ', '-')
  return <span className={`status-badge tone-${value}`}>{children}</span>
}
