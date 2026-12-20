
import React from 'react';
import { Scenario } from '../types';

interface ScenarioSelectorProps {
  scenarios: Scenario[];
  onSelectScenario: (scenario: Scenario) => void;
}

const ScenarioCard: React.FC<{ scenario: Scenario; onSelect: () => void }> = ({ scenario, onSelect }) => (
  <div
    onClick={onSelect}
    className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-sky-500"
  >
    <div className="text-5xl mb-4">{scenario.emoji}</div>
    <h3 className="text-xl font-bold text-slate-800 mb-2">{scenario.title_fr}</h3>
    <p className="text-slate-600">{scenario.description_fr}</p>
  </div>
);

const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({ scenarios, onSelectScenario }) => {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Choisis un scénario</h2>
      <p className="text-lg text-slate-600 mb-12">Clique sur une situation pour commencer à pratiquer ton français !</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {scenarios.map((scenario) => (
          <ScenarioCard key={scenario.id} scenario={scenario} onSelect={() => onSelectScenario(scenario)} />
        ))}
      </div>
    </div>
  );
};

export default ScenarioSelector;
