import React, { useState } from "react";

interface VoiceRecorderProps {
  onRecordComplete: (blob: Blob) => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecordComplete }) => {
  const [isRecording, setIsRecording] = useState(false);

  const handleStartRecording = () => {
    setIsRecording(true);
    // Implement recording logic
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    // Implement stop recording logic
    onRecordComplete(new Blob());
  };

  return (
    <button
      onClick={isRecording ? handleStopRecording : handleStartRecording}
      className={`p-2 rounded-full ${isRecording ? "bg-red-600" : "bg-blue-600"} text-white`}
    >
      {isRecording ? "Stop" : "Record"}
    </button>
  );
};
