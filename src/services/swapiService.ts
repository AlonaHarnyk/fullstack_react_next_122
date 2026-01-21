import axios from "axios";

interface Character {
  name: string;
  height: string;
  mass: string;
}

export const fetchPerson = async (id: number) => {
  const response = await axios.get<Character>(
    `https://swapi.info/api/people/${id}`,
  );
  return response.data;
};
