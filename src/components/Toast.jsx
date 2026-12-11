import { useEffect, useRef, useState } from 'react';
import { registerToast } from '../lib/toast';

export default function Toast() {
  const [message, setMessage] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    registerToast((text) => {
      setMessage(text);
      setShow(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), 2000);
    });
    return () => {
      registerToast(null);
      clearTimeout(timer.current);
    };
  }, []);

  return <div className={`toast${show ? ' is-show' : ''}`} id="toast">{message}</div>;
}
