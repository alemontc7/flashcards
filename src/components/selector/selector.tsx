import './selector.css';

type TopicSelectorProps = {
    id: string;
    topics: string[];
    value: string;
    onChange: (value: string) => void;    
}

export function TopicSelector({id, topics, onChange, value}: TopicSelectorProps){
    return(
        <>
        <select id={id} className="controls__select" onChange={(e) => onChange(e.target.value)} value={value}>
          {topics.map((topic) => 
          (
            <option value={topic}>{topic}</option>
          ))}
        </select>
        </>
    );
};