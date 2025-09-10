import { GamesFound, GameCardsItems } from "../index.js";

const GameCards = ({ data, counter }) => {
  return (
    <>
      <GamesFound {...{ data, counter }} />

      <GameCardsItems {...{ data }} />
    </>
  );
};

export default GameCards;
