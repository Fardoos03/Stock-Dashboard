import { useMemo, useState } from 'react';

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant',
    content:
      'Hej, jeg er Market Copilot. Spørg mig om en aktie/krypto/metallers status, top gainer eller samlet watchlist-overblik.',
  },
];

export const AIChatPanel = ({ onAsk }) => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');

  const canSend = useMemo(() => Boolean(input.trim()), [input]);

  const sendMessage = (event) => {
    event.preventDefault();
    if (!canSend) return;

    const question = input.trim();
    const userMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: question,
    };

    const reply = onAsk(question);
    const assistantMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: reply,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput('');
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 lg:col-span-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">AI Market Chat</h2>
        <span className="rounded-md border border-cyan-700/70 px-2 py-1 text-[10px] uppercase tracking-wide text-cyan-300">
          In-App AI
        </span>
      </div>

      <div className="mb-3 h-72 space-y-2 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/80 p-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[92%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
              message.role === 'assistant'
                ? 'border border-slate-700 bg-slate-900 text-slate-200'
                : 'ml-auto bg-cyan-600/20 text-cyan-100'
            }`}
          >
            {message.content}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Fx: Hvordan går NVDA i dag?"
          className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
        />

        <button
          type="submit"
          disabled={!canSend}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            canSend
              ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
              : 'cursor-not-allowed bg-slate-800 text-slate-500'
          }`}
        >
          Send
        </button>
      </form>
    </section>
  );
};
