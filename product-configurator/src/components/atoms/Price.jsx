import { formatINR } from '../../utils/pricing'

export function Price({ amount, className = '' }) {
  return <span className={`price ${className}`.trim()}>{formatINR(amount)}</span>
}

