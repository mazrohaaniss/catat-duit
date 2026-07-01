import React from 'react';
import { MessageSquare } from 'lucide-react';

const ChatWidget = () => {
  return (
    <>
      {/* Floating Action Button - Direct Link to WhatsApp Bot Number */}
      <a 
        href="https://wa.me/6289646303500?text=catat%20duit"
        target="_blank"
        rel="noopener noreferrer"
        className="wa-fab"
        title="Chat WhatsApp Bot Catat Duit"
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', textDecoration: 'none' }}
      >
        <MessageSquare size={26} />
        <div className="wa-fab-tooltip">
          <span>Catat Pengeluaran via WhatsApp</span>
        </div>
      </a>
    </>
  );
};

export default ChatWidget;
