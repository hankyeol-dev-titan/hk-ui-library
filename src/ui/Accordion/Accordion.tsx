import { useId, useState } from 'react';
import { cx } from '../_shared/cx';
import type { AccordionProps } from '../../types/props/Accordion';
import './Accordion.css';

export function Accordion({ items, multiple = false, defaultOpen = [], className }: AccordionProps) {
  const base = useId();
  const [open, setOpen] = useState<string[]>(defaultOpen);

  const toggle = (id: string) => {
    setOpen((current) => {
      if (current.includes(id)) return current.filter((x) => x !== id);
      return multiple ? [...current, id] : [id];
    });
  };

  return (
    <div className={cx('ui-accordion', className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const headId = `${base}-head-${item.id}`;
        const panelId = `${base}-panel-${item.id}`;
        return (
          <section key={item.id} className="item" data-open={isOpen || undefined}>
            <h3 className="heading">
              <button
                type="button"
                id={headId}
                className="head"
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
              >
                {item.title}
                <span className="mark" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={headId} className="panel">
              <div className="inner">
                <div className="body">{item.content}</div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
