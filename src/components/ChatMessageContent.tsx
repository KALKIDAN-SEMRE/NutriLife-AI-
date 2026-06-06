import { Fragment, type ReactNode } from "react"

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((segment, i) =>
    segment.startsWith("**") && segment.endsWith("**") ? (
      <strong key={i} className="font-semibold text-foreground">
        {segment.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{segment}</Fragment>
    ),
  )
}

export default function ChatMessageContent({ content }: { content: string }) {
  const lines = content.split("\n")
  const blocks: ReactNode[] = []
  let bulletItems: string[] = []
  let numberedItems: string[] = []

  const flushBullets = () => {
    if (bulletItems.length === 0) return
    blocks.push(
      <ul
        key={`ul-${blocks.length}`}
        className="my-1.5 list-disc space-y-1 pl-4 marker:text-primary"
      >
        {bulletItems.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>,
    )
    bulletItems = []
  }

  const flushNumbered = () => {
    if (numberedItems.length === 0) return
    blocks.push(
      <ol
        key={`ol-${blocks.length}`}
        className="my-1.5 list-decimal space-y-1 pl-4 marker:font-semibold marker:text-primary"
      >
        {numberedItems.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ol>,
    )
    numberedItems = []
  }

  const flushLists = () => {
    flushBullets()
    flushNumbered()
  }

  for (const line of lines) {
    const bulletMatch = line.match(/^\s*[-*•]\s+(.*)$/)
    const numberedMatch = line.match(/^\s*\d+\.\s+(.*)$/)

    if (bulletMatch) {
      flushNumbered()
      bulletItems.push(bulletMatch[1])
      continue
    }

    if (numberedMatch) {
      flushBullets()
      numberedItems.push(numberedMatch[1])
      continue
    }

    flushLists()

    if (line.trim() === "") {
      if (blocks.length > 0) {
        blocks.push(<div key={`sp-${blocks.length}`} className="h-1.5" />)
      }
      continue
    }

    blocks.push(
      <p key={`p-${blocks.length}`} className="leading-relaxed">
        {renderInline(line)}
      </p>,
    )
  }

  flushLists()

  return <div className="space-y-0.5">{blocks}</div>
}
