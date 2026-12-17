import { Fragment } from 'react';

export function HomeWords({ text }) {
  return text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className="home-word-mask">
        <span className="home-word" style={{ '--word-delay': `${Math.min(index * 65, 520)}ms` }}>{word}</span>
      </span>
    </Fragment>
  ));
}
