import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import ChatInterface from './components/ChatInterface';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cafe-black text-white font-sans selection:bg-cafe-gold selection:text-black">
      <Navbar onChatToggle={() => setIsChatOpen(true)} />

      <main>
        <Hero />
        <Menu />
      </main>

      <footer className="bg-zinc-900 py-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">© 2024 Tharun Cafe. All rights reserved.</p>
        </div>
      </footer>

      <ChatInterface
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
}

export default App;
