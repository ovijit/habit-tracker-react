import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [habitName, setHabitName] = useState("");

  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");
    return savedHabits ? JSON.parse(savedHabits) : [];
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  function addHabit(e) {
    e.preventDefault();

    if (habitName.trim() === "") {
      return;
    }

    const newHabit = {
      id: Date.now(),
      name: habitName,
      completed: false,
    };

    setHabits([...habits, newHabit]);
    setHabitName("");
  }

  function toggleHabit(id) {
    const updatedHabits = habits.map((habit) => {
      if (habit.id === id) {
        return {
          ...habit,
          completed: !habit.completed,
        };
      }

      return habit;
    });

    setHabits(updatedHabits);
  }

  function deleteHabit(id) {
    const remainingHabits = habits.filter((habit) => habit.id !== id);
    setHabits(remainingHabits);
  }

  return (
    <div className="app">
      <div className="card">
        <h1>Habit Tracker</h1>
        <p>Track your daily habits using React.</p>

        <form onSubmit={addHabit}>
          <input
            type="text"
            placeholder="Enter a habit"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
          />

          <button type="submit">Add Habit</button>
        </form>

        <div className="habit-list">
          {habits.length === 0 ? (
            <p>No habits added yet.</p>
          ) : (
            habits.map((habit) => (
              <div className="habit" key={habit.id}>
                <span className={habit.completed ? "done" : ""}>
                  {habit.name}
                </span>

                <div>
                  <button onClick={() => toggleHabit(habit.id)}>
                    {habit.completed ? "Undo" : "Done"}
                  </button>

                  <button onClick={() => deleteHabit(habit.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;