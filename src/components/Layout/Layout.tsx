import { ReactNode } from 'react';
import Appbar from '../AppBar';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Appbar />
      {children}
    </>
  );
}
