import {Button} from "./Button";
import {Link} from "react-router";

export function About() {
  return (
    <section id="about" className="flex flex-col items-center py-4 px-2 border-b fade-up">
      <h2 className="text-2xl font-bold">About me</h2>
      <p className="mt-4">
        I am Minki. I enjoy learning new things and building websites.
      </p>
      <Button />
     
    </section>
  );
}