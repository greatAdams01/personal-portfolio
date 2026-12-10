export function Lines({ as = 'h1', lines, className, delay = 0, step = 0.1 }) {
  const Tag = as

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.12em]">
          <span
            className="rise block"
            style={{ animationDelay: `${delay + index * step}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}
