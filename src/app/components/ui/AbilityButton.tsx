import { Ability } from "../data/Ability";

type AbilityButtonProps = {
  data: Ability;
};

export default function AbilityButton({ data }: AbilityButtonProps) {
  return (
    <a href={`/abilities/${data.key}.html`} title={data.description}>
      <div
        style={{
          borderRadius: "3px",
          minWidth: "60px",
          display: "inline-block",
          backgroundColor: "#5bb8f0",
          padding: "4px",
          margin: "2px",
          border: "1px solid #000",
          color: "white",
          textAlign: "center",
          textShadow:
            "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
        }}
      >
        {data.name}
      </div>
    </a>
  );
}
