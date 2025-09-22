import "./fab.css";

type FabProps = {
  onClick: () => void;
};

export default function Fab({ onClick}: FabProps) {
  return (
    <button
      type="button"
      className="fab fab--bl"
      onClick={onClick}
    >
      +
    </button>
  );
}
