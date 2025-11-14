import React from 'react';

interface RuleCardProps {
  onStart: () => void;
}

const RuleItem: React.FC<{ title: string; examples: string[]; content: React.ReactNode }> = ({ title, examples, content }) => (
  <li className="flex items-start space-x-4">
    <span className="text-primary font-bold text-2xl mt-1">=&gt;</span>
    <div>
      <h3 className="font-semibold text-lg text-dark-text">{title}</h3>
      <div className="text-light-text pl-4 border-l-2 border-slate-600 ml-1 mt-1">
        {content}
        <div className="mt-2 text-sm italic">
          {examples.map((ex, i) => <p key={i}>{ex}</p>)}
        </div>
      </div>
    </div>
  </li>
);

const RuleCard: React.FC<RuleCardProps> = ({ onStart }) => {
  return (
    <div className="bg-light-bg p-8 rounded-2xl shadow-lg border border-slate-700 animate-fade-in">
      <h2 className="text-2xl font-bold text-primary mb-6 border-b border-slate-700 pb-4">English Grammar Rules</h2>
      <div className="space-y-6">
        <div>
            <h3 className="font-bold text-xl text-dark-text mb-4">(3) Terceira pessoa do singular do presente:</h3>
            <ul className="space-y-6">
                <RuleItem title='Acrescenta-se "-s" ao verbo.' content={null} examples={["Ex: I send; She sends"]}/>
                <RuleItem title='Quando o verbo termina em “-o, -x, -ss, -ch, -sh”' content={<p>Acrescenta-se <span className="font-semibold text-primary">"-es"</span>.</p>} examples={["Ex: I wash; She washes"]}/>
                <RuleItem title='Quando verbo terminar em “-y” precedido de consoante' content={<p>Corta-se o “-y” e acrescenta-se <span className="font-semibold text-primary">"-ies"</span></p>} examples={["Ex: I study; She studies"]}/>
            </ul>
        </div>
        <div>
            <h3 className="font-bold text-xl text-dark-text mb-4">(4) Exceção para o verbo “to have”:</h3>
            <div className="flex items-start space-x-4">
                <p className="text-light-text pl-4 border-l-2 border-slate-600 ml-1">
                    Que na 3ª pessoa do singular é <span className="font-semibold text-primary">“has”</span>.
                </p>
            </div>
        </div>
      </div>
      <button
        onClick={onStart}
        className="w-full mt-8 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-400 transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        Start Quiz
      </button>
    </div>
  );
};

export default RuleCard;