import './Progress-bar.scss'

interface ProgressBarProps {
  progress: number;
  onProgressChange: (value: number) => void;
}

export const ProgressBar = ({ progress, onProgressChange }: ProgressBarProps) => {

  const handleProgressBarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onProgressChange(Number(event.target.value));
  };

  return (
    <div className="progress-bar-container">
      <div className='progress-bar-container__text'>
        <p>Sed ut perspiciatis, unde omnis iste natus</p>
        <div className="progress-bar-container__percent">{progress} %</div>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={handleProgressBarChange}
        className="progress-bar-container__input"
      />
    </div>
  );
}