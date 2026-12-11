import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Reveal from './Reveal';
import useInView from '../hooks/useInView';
import { cards, projects } from '../data';

const FILTERS = [['all', 'All'], ['mobile', 'Mobile'], ['web', 'Web']];

function Card({ card, index, hidden, forceIn, onOpen }) {
  const [ref, inView] = useInView();
  const cls = `card${inView || forceIn ? ' is-in' : ''}${hidden ? ' is-hidden' : ''}`;
  return (
    <article ref={ref} className={cls} data-type={card.type} data-project={index} onClick={() => onOpen(index)}>
      <div className="card__media"><img src={card.img} alt={card.alt} loading="lazy" /></div>
      <div className="card__info"><h3>{card.title}</h3><span>{card.meta}</span></div>
    </article>
  );
}

function Modal({ current, open, onClose }) {
  const p = current === null ? null : projects[current];
  return createPortal(
    <div className={`modal${open ? ' is-open' : ''}`} id="modal" aria-hidden={open ? 'false' : 'true'} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button className="modal__close" id="modalClose" aria-label="Close" onClick={onClose}>✕</button>
        <div className="modal__media"><img id="modalImg" src={p ? cards[current].img : undefined} alt={p ? p.title : ''} /></div>
        <div className="modal__body">
          <span className="modal__tag" id="modalTag">{p?.tag}</span>
          <h3 id="modalTitle">{p?.title}</h3>
          <p id="modalText">{p?.text}</p>
          <ul className="modal__list" id="modalList">{p?.points.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="modal__stack" id="modalStack">{p?.stack.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function Work() {
  const [filter, setFilter] = useState('all');
  const [filtered, setFiltered] = useState(false);
  const [current, setCurrent] = useState(null);
  const [open, setOpen] = useState(false);

  const openProject = (i) => {
    setCurrent(i);
    setOpen(true);
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    setOpen(false);
    document.body.style.overflow = '';
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section__top">
          <div className="label"><b>(02)</b> Selected work</div>
          <Reveal as="h2" className="heading fade">Things I've <em>built</em></Reveal>
          <Reveal className="filters fade" id="filters">
            {FILTERS.map(([key, label]) => (
              <button key={key} className={filter === key ? 'is-active' : undefined} data-filter={key} onClick={() => { setFilter(key); setFiltered(true); }}>{label}</button>
            ))}
          </Reveal>
        </div>

        <div className="cards" id="cards">
          {cards.map((card, i) => (
            <Card key={card.title} card={card} index={i} hidden={filter !== 'all' && card.type !== filter} forceIn={filtered} onOpen={openProject} />
          ))}
        </div>
      </div>

      <Modal current={current} open={open} onClose={close} />
    </section>
  );
}
