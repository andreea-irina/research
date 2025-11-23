import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { LearningPlan as LearningPlanType } from '../types';
import './LearningPlan.css';

export const LearningPlan: React.FC = () => {
  const [plan, setPlan] = useState<LearningPlanType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadLatestPlan();
  }, []);

  const loadLatestPlan = async () => {
    try {
      const { learningPlan } = await api.learningPlans.getLatest();
      setPlan(learningPlan);
    } catch (err) {
      console.log('No existing plan found');
    }
  };

  const generateNewPlan = async () => {
    setLoading(true);
    setError(null);

    try {
      const { learningPlan } = await api.learningPlans.generate();
      setPlan(learningPlan);
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to generate learning plan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="learning-plan">
      <div className="plan-header">
        <h2>Your Learning Roadmap</h2>
        <button
          onClick={generateNewPlan}
          disabled={loading}
          className="button"
        >
          {loading ? 'Generating...' : plan ? 'Regenerate Plan' : 'Generate Plan'}
        </button>
      </div>

      <p className="description">
        AI-powered personalized reading progression based on your goals and book collection.
      </p>

      {error && (
        <div className="error-message">{error}</div>
      )}

      {loading && (
        <div className="loading">Generating your personalized learning plan...</div>
      )}

      {!loading && !plan && !error && (
        <div className="empty-state">
          <p>No learning plan yet. Set your goals and add books to your collection, then generate a personalized plan!</p>
        </div>
      )}

      {plan && !loading && (
        <div className="plan-content">
          <div className="goals-section">
            <h3>Your Goals</h3>
            <ul className="goals-list">
              {plan.goals.map((goal, index) => (
                <li key={index}>{goal}</li>
              ))}
            </ul>
          </div>

          <div className="roadmap-section">
            <h3>Reading Progression Roadmap</h3>
            <div className="roadmap-timeline">
              {plan.roadmap.map((step, index) => (
                <div key={index} className="roadmap-step">
                  <div className="step-number">{step.order}</div>
                  <div className="step-content">
                    <div className="step-book">
                      <h4>{step.bookTitle}</h4>
                      <p className="step-author">by {step.bookAuthor}</p>
                    </div>

                    <div className="step-reasoning">
                      <strong>Why this book:</strong>
                      <p>{step.reasoning}</p>
                    </div>

                    {step.estimatedDuration && (
                      <div className="step-duration">
                        <strong>Estimated time:</strong> {step.estimatedDuration}
                      </div>
                    )}

                    {step.keyTakeaways && step.keyTakeaways.length > 0 && (
                      <div className="step-takeaways">
                        <strong>Key takeaways to focus on:</strong>
                        <ul>
                          {step.keyTakeaways.map((takeaway, i) => (
                            <li key={i}>{takeaway}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="plan-footer">
            <p className="plan-date">
              Plan created: {new Date(plan.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
