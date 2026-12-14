interface JourneyProps {
  steps: readonly { title: string; text: string }[];
  light?: boolean;
}

export function Journey({ steps, light = false }: JourneyProps) {
  return (
    <ol className={`journey ${light ? "journey--light" : ""}`}>
      {steps.map((step, index) => (
        <li className="journey__step" key={step.title}>
          <div className="journey__marker">
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="journey__content">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
