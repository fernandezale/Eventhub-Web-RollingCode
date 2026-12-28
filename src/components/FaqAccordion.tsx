import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { MinusSignIcon, PlusSignIcon } from '@hugeicons/core-free-icons'

export type FaqItem = {
  question: string
  answer: string
}

const FaqAccordion = ({ items }: { items: FaqItem[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface/60">
      {items.map((item, index) => {
        const open = openIndex === index
        const triggerId = `faq-trigger-${index}`
        const panelId = `faq-panel-${index}`
        return (
          <div
            key={item.question}
            className="border-b border-line last:border-b-0"
          >
            <button
              type="button"
              id={triggerId}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-fg transition-colors hover:bg-elevated/60 sm:px-5 sm:text-base"
            >
              <span>{item.question}</span>
              <HugeiconsIcon
                icon={open ? MinusSignIcon : PlusSignIcon}
                size={18}
                strokeWidth={1.8}
                className="shrink-0 text-aqua-accent"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!open}
              className="px-4 pb-5 sm:px-5"
            >
              <p className="flex flex-col gap-2 text-sm leading-relaxed text-muted sm:flex-row sm:items-start">
                <span className="inline-flex w-fit shrink-0 rounded border border-aqua-accent/30 bg-aqua-accent/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-aqua-accent">
                  TODO
                </span>
                <span>{item.answer}</span>
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FaqAccordion
