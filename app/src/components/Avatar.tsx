import { img } from "../format";

export function Avatar({ photo, name }: { photo?: string; name: string }) {
  return photo ? <img className="round" src={img(photo)} alt="" /> : <span className="round">{name[0]}</span>;
}
