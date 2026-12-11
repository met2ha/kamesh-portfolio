import useInView from '../hooks/useInView';

// Adds "is-in" when the element scrolls into view (replaces the original .fade observer).
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  return <Tag ref={ref} className={`${className}${inView ? ' is-in' : ''}`} {...rest}>{children}</Tag>;
}
