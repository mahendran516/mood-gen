import MoodInput from "@/components/ui/MoodInput";
import MoodOutput from "@/components/ui/MoodOutput";
import { useState } from "react";

const Home = () => {
  const [mood, setMood] = useState("");
  const [subject, setSubject] = useState("");
  const [footer, setFooter] = useState("");
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    const lowerMood = mood.toLowerCase();

    if (lowerMood.includes("happy")) {
      setSubject("feeling great today !");
      setFooter("stay awesome");
    } else if (lowerMood.includes("sad")) {
      setSubject("just another tough day...");
      setFooter("sending hugs");
    } else if (lowerMood.includes("angry")) {
      setSubject("need to cool of...");
      setFooter("deep breaths");
    } else {
      setSubject("mood update");
      setFooter("caught you later");
    }

    setGenerated(true);
  };

  const handleRest = () => {
    setMood("");
    setFooter("");
    setSubject("");
    setGenerated(false);
  };
  return (
    <div className="max-w-xl mx-auto mt-20 p-6 shadow-sm rounded">
      <h2 className="text-2xl font-bold text-gray-800">MoodMail Generator</h2>
      {!generated ? (
        <MoodInput
          mood={mood}
          setMood={setMood}
          onGenerate={handleGenerate}
          disabled={generated}
        />
      ) : (
        <MoodOutput subject={subject} footer={footer} onReset={handleRest} />
      )}
    </div>
  );
};

export default Home;
