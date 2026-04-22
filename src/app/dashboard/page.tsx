"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Dashboard() {
  const [habits, setHabits] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState<any>(null);

  // Fetch user and habits
  useEffect(() => {
    const getUserAndHabits = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      if (!user || userError) {
        window.location.href = "/login";
        return;
      }
      setUser(user);
      fetchHabits(user.id);
    };
    getUserAndHabits();
    // eslint-disable-next-line
  }, []);

  const fetchHabits = async (user_id: string) => {
    setLoading(true);
    setError("");
    const { data, error } = await supabase
      .from("habits")
      .select("*")
      .eq("user_id", user_id)
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setHabits(data || []);
    setLoading(false);
  };

  const addHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !user) return;
    setLoading(true);
    setError("");
    const { error } = await supabase.from("habits").insert([
      { title, user_id: user.id },
    ]);
    if (error) setError(error.message);
    setTitle("");
    fetchHabits(user.id);
    setLoading(false);
  };

  const toggleHabit = async (id: string, completed: boolean) => {
    if (!user) return;
    setLoading(true);
    setError("");
    const { error } = await supabase
      .from("habits")
      .update({ completed: !completed })
      .eq("id", id)
      .eq("user_id", user.id);
    if (error) setError(error.message);
    fetchHabits(user.id);
    setLoading(false);
  };

  const deleteHabit = async (id: string) => {
    if (!user) return;
    setLoading(true);
    setError("");
    const { error } = await supabase
      .from("habits")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);
    if (error) setError(error.message);
    fetchHabits(user.id);
    setLoading(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-zinc-900 dark:to-zinc-800">
      <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-md border border-zinc-100 dark:border-zinc-800">
        <h1 className="text-3xl font-extrabold mb-6 text-indigo-700 dark:text-indigo-300 text-center tracking-tight">My Habits</h1>
        <form onSubmit={addHabit} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a new habit"
            className="flex-1 p-3 border-2 border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:from-indigo-600 hover:to-blue-600 transition disabled:opacity-60"
            disabled={loading}
          >
            Add
          </button>
        </form>
        {loading && <p className="mb-4 text-gray-500">Loading...</p>}
        {error && <p className="mb-4 text-red-600">{error}</p>}
        {habits.length === 0 && !loading && (
          <p className="text-gray-400 text-center">No habits yet.</p>
        )}
        <ul className="space-y-3">
          {habits.map(habit => (
            <li
              key={habit.id}
              className="flex items-center justify-between p-3 border border-zinc-100 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-800 hover:shadow transition"
            >
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={habit.completed}
                  onChange={() => toggleHabit(habit.id, habit.completed)}
                  className="accent-indigo-600 w-5 h-5 rounded"
                />
                <span className={habit.completed ? "line-through text-gray-400" : "text-zinc-900 dark:text-zinc-100 font-medium"}>
                  {habit.title}
                </span>
              </label>
              <button
                onClick={() => deleteHabit(habit.id)}
                className="text-red-500 hover:text-red-700 ml-2 font-semibold transition"
                disabled={loading}
                title="Delete habit"
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
