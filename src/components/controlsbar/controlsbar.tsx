import "./controlsbar.css";
import { TopicSelector } from "../selector/selector";
import SearchForm from "../searchform/searchform";
import { Button } from "../button/button";

type ControlsBarProps = {
    topics: string[];
    selectedTopic: string;
    onTopicChange: (value: string) => void;
    query: string;
    onSearch: (query: string) => void;
    onQueryChange: (v: string) => void;
    onActivateStudyMode: () => void;
}

export default function ControlsBar({
    topics,
    selectedTopic,
    onTopicChange,
    query,
    onSearch,
    onActivateStudyMode,
    onQueryChange
}: ControlsBarProps){
    return (
        <div className="controls">
          <TopicSelector id="1" topics={topics} onChange={onTopicChange} value={selectedTopic}/>
          <SearchForm
            query={query}
            onSearch={onSearch}
            onQueryChange={onQueryChange}
          />
          <div className="controls__spacer" aria-hidden="true"></div>
          <Button
            variant="primary"
            className="controls__mode"
            onClick={onActivateStudyMode}
          >
            Study mode
          </Button>
        </div>
    );
}