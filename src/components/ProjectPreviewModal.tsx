/**
 * Interactive Project Preview & Architecture Modal triggered by each project's "Live" button.
 * Provides live interactive sandboxes for SpendWise (localStorage expense tracker),
 * TaskNest (localStorage to-do manager), AI Code Review analyzer, and Invoice calculator.
 */
import { Check, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

interface ExpenseEntry {
  id: string;
  label: string;
  category: string;
  amount: number;
}

interface TaskEntry {
  id: string;
  text: string;
  completed: boolean;
}

const DEFAULT_EXPENSES: ExpenseEntry[] = [
  { id: '1', label: 'Cloud Hosting Credits', category: 'Infrastructure', amount: 450 },
  { id: '2', label: 'Technical Reference Book', category: 'Education', amount: 680 },
];

const DEFAULT_TASKS: TaskEntry[] = [
  { id: '1', text: 'Optimize FastAPI AST inspection endpoint', completed: true },
  { id: '2', text: 'Add Docker multi-stage build cache', completed: false },
];

function SpendWiseDemo() {
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(() => {
    try {
      const stored = localStorage.getItem('portfolio_spendwise_demo');
      return stored ? (JSON.parse(stored) as ExpenseEntry[]) : DEFAULT_EXPENSES;
    } catch {
      return DEFAULT_EXPENSES;
    }
  });
  const [label, setLabel] = useState('');
  const [category, setCategory] = useState('Infrastructure');
  const [amount, setAmount] = useState('');
  const budget = 3000;

  useEffect(() => {
    try {
      localStorage.setItem('portfolio_spendwise_demo', JSON.stringify(expenses));
    } catch {
      // Ignore storage quota errors
    }
  }, [expenses]);

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!label.trim() || Number.isNaN(num) || num <= 0) return;
    setExpenses((prev) => [
      { id: String(Date.now()), label: label.trim(), category, amount: num },
      ...prev,
    ]);
    setLabel('');
    setAmount('');
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Interactive SpendWise Sandbox (saved to localStorage)
          </p>
          <p className="font-[var(--font-mono)] text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
            Spent ₹{totalSpent.toLocaleString('en-IN')} / ₹{budget.toLocaleString('en-IN')} Budget
          </p>
        </div>
        <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#0F766E] dark:text-[#14B8A6]">
          Remaining: ₹{Math.max(0, budget - totalSpent).toLocaleString('en-IN')}
        </span>
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Expense title"
          aria-label="Expense title"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none sm:col-span-5 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Expense category"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none sm:col-span-3 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <option value="Infrastructure">Infrastructure</option>
          <option value="Education">Education</option>
          <option value="Utilities">Utilities</option>
        </select>
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount (₹)"
          aria-label="Expense amount"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none sm:col-span-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#4F46E5] px-3 py-2 text-sm font-medium text-white hover:bg-[#4338CA] sm:col-span-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add
        </button>
      </form>

      <ul className="max-h-40 space-y-2 overflow-y-auto">
        {expenses.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <span className="font-medium text-slate-900 dark:text-slate-100">{item.label}</span>
              <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">· {item.category}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-[var(--font-mono)] tabular-nums text-slate-800 dark:text-slate-200">
                ₹{item.amount}
              </span>
              <button
                type="button"
                onClick={() => setExpenses((prev) => prev.filter((x) => x.id !== item.id))}
                aria-label={`Delete ${item.label}`}
                className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TaskNestDemo() {
  const [tasks, setTasks] = useState<TaskEntry[]>(() => {
    try {
      const stored = localStorage.getItem('portfolio_tasknest_demo');
      return stored ? (JSON.parse(stored) as TaskEntry[]) : DEFAULT_TASKS;
    } catch {
      return DEFAULT_TASKS;
    }
  });
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [text, setText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('portfolio_tasknest_demo', JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks((prev) => [{ id: String(Date.now()), text: text.trim(), completed: false }, ...prev]);
    setText('');
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Interactive TaskNest Sandbox (saved to localStorage)
        </p>
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
          {(['all', 'active', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                filter === tab
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
          aria-label="New task description"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#4F46E5] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-[#4338CA]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add
        </button>
      </form>

      <ul className="max-h-40 space-y-2 overflow-y-auto">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() =>
                setTasks((prev) =>
                  prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t))
                )
              }
              className="flex items-center gap-2.5 text-left"
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  task.completed
                    ? 'border-[#14B8A6] bg-[#14B8A6] text-white'
                    : 'border-slate-300 dark:border-slate-600'
                }`}
              >
                {task.completed && <Check className="h-3 w-3" aria-hidden="true" />}
              </span>
              <span
                className={
                  task.completed
                    ? 'text-slate-400 line-through dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-100'
                }
              >
                {task.text}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
              aria-label={`Remove ${task.text}`}
              className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CodeReviewSandbox({ mode }: { mode: 'code-review' | 'assistant' }) {
  const [sampleLang, setSampleLang] = useState<'python' | 'javascript'>('python');

  const analysis =
    sampleLang === 'python'
      ? {
          snippet: `def filter_even(nums):\n    res = []\n    for i in range(len(nums)):\n        if nums[i] % 2 == 0:\n            res.append(nums[i])\n    return res`,
          finding: 'Loop index anti-pattern detected on line 3. Replace range(len(nums)) with list comprehension.',
          optimized: `def filter_even(nums: list[int]) -> list[int]:\n    return [n for n in nums if n % 2 == 0]`,
          score: mode === 'code-review' ? 'Quality Score: 92 / 100' : 'REST Latency: 18 ms · 1 Suggestion',
        }
      : {
          snippet: `function fetchUsers(ids) {\n  var out = [];\n  for (var i = 0; i < ids.length; i++) {\n    out.push(ids[i]);\n  }\n  return out;\n}`,
          finding: 'Legacy var declaration detected. Use const/let and immutable array transformation.',
          optimized: `const fetchUsers = (ids) => ids.map((id) => id);`,
          score: mode === 'code-review' ? 'Quality Score: 90 / 100' : 'REST Latency: 14 ms · 2 Suggestions',
        };

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-[var(--font-mono)] text-xs text-[#0F766E] dark:text-[#14B8A6]">
          {analysis.score}
        </span>
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
          {(['python', 'javascript'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setSampleLang(lang)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                sampleLang === lang
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">Input Snippet</p>
          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-[var(--font-mono)] text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            {analysis.snippet}
          </pre>
        </div>
        <div>
          <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">Suggested Refactor</p>
          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-[var(--font-mono)] text-xs text-[#4F46E5] dark:border-slate-800 dark:bg-slate-900 dark:text-[#14B8A6]">
            {analysis.optimized}
          </pre>
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">{analysis.finding}</p>
    </div>
  );
}

function InvoiceSandbox() {
  const [qty, setQty] = useState(2);
  const [rate, setRate] = useState(4500);
  const subtotal = qty * rate;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
        Interactive Billing Logic Preview (18% GST Calculation)
      </p>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
          Quantity
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-[var(--font-mono)] text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </label>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
          Unit Rate (₹)
          <input
            type="number"
            min={100}
            step={100}
            value={rate}
            onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-[var(--font-mono)] text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-[var(--font-mono)] text-xs tabular-nums dark:border-slate-800">
        <span className="text-slate-600 dark:text-slate-300">Subtotal: ₹{subtotal.toLocaleString('en-IN')}</span>
        <span className="text-slate-600 dark:text-slate-300">GST (18%): ₹{tax.toLocaleString('en-IN')}</span>
        <span className="font-semibold text-[#4F46E5] dark:text-[#14B8A6]">
          Total: ₹{total.toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  );
}

export default function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="font-[var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
              {project.techStack.join(' · ')}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {project.description}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              System Architecture Highlights
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {project.architectureHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14B8A6]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Live Sandbox */}
          {project.interactiveType === 'spendwise' && <SpendWiseDemo />}
          {project.interactiveType === 'tasknest' && <TaskNestDemo />}
          {(project.interactiveType === 'code-review' || project.interactiveType === 'assistant') && (
            <CodeReviewSandbox mode={project.interactiveType} />
          )}
          {project.interactiveType === 'invoice' && <InvoiceSandbox />}

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Close
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-[#4338CA]"
            >
              View on GitHub
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
