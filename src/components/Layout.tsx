import React, { type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
  title: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  return (
    <div className="layout-container">
      <Sidebar />
      <main className="main-content">
        <TopBar title={title} />
        <div className="content-area">
          {children}
        </div>
      </main>
    </div>
  );
};
