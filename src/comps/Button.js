import "./styles/Button.css";

export const Button = ({paginationClick}) => (
    <button className="Button" onClick={paginationClick}>Load more</button>
)