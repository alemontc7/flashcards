import { Button } from "../button/button";
import './searchform.css';

type SearchFormProps = {
    query: string;
    onSearch: (query: string) => void;
    onQueryChange: (v: string) => void;
}

export default function SearchForm({onSearch, query, onQueryChange}: SearchFormProps){
    return(
        <>
            <form className="controls__search" onSubmit={(e) => {e.preventDefault(); onSearch(query); }}>
              <input className="controls__input" placeholder="Type something…" value={query} onChange={(e) => onQueryChange(e.target.value)}/>
              <Button type="submit" variant="primary" className="controls__submit">Search</Button>
            </form>
        </>
    );
}