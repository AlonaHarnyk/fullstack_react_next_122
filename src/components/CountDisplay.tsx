/**
 * - Відображає текст з поточним значенням count
 * - Рендериться у App
 */

interface CountDisplayProps {
  clicks: number
}

export default function CountDisplay({clicks}: CountDisplayProps) {
  return <div>The current counter value is {clicks}</div>;
}
