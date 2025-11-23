import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './GoalsInput.css';

export const GoalsInput: React.FC = () => {
  const [goals, setGoals] = useState<string[]>(['']);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    try {
      const { goals: existingGoals } = await api.goals.get();
      if (existingGoals.length > 0) {
        setGoals(existingGoals.map(g => g.description));
      }
    } catch (err) {
      console.error('Failed to load goals');
    }
  };

  const addGoal = () => {
    if (goals.length < 5) {
      setGoals([...goals, '']);
    }
  };

  const removeGoal = (index: number) => {
    if (goals.length > 1) {
      setGoals(goals.filter((_, i) => i !== index));
    }
  };

  const updateGoal = (index: number, value: string) => {
    const newGoals = [...goals];
    newGoals[index] = value;
    setGoals(newGoals);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validGoals = goals.filter(g => g.trim() !== '');

    if (validGoals.length === 0) {
      setMessage({ type: 'error', text: 'Please enter at least one goal' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      await api.goals.set(validGoals);
      setMessage({
        type: 'success',
        text: `Successfully saved ${validGoals.length} goal${validGoals.length > 1 ? 's' : ''}!`
      });
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to save goals'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="goals-input">
      <h2>Your Learning Goals</h2>
      <p className="description">
        Enter 1-5 goals you want to achieve. The AI will create a personalized reading plan based on your goals and book collection.
      </p>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="goals-list">
          {goals.map((goal, index) => (
            <div key={index} className="goal-item">
              <span className="goal-number">{index + 1}</span>
              <input
                type="text"
                value={goal}
                onChange={(e) => updateGoal(index, e.target.value)}
                placeholder={`Goal ${index + 1}: e.g., Learn React development`}
                className="goal-input"
              />
              {goals.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeGoal(index)}
                  className="remove-button"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="button-group">
          {goals.length < 5 && (
            <button
              type="button"
              onClick={addGoal}
              className="button secondary"
            >
              Add Goal ({goals.length}/5)
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="button"
          >
            {loading ? 'Saving...' : 'Save Goals'}
          </button>
        </div>
      </form>
    </div>
  );
};
