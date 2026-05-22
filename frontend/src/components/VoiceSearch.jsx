import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Search, Loader2 } from 'lucide-react';

const VoiceSearch = ({ onSearch }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if (window.webkitSpeechRecognition || window.SpeechRecognition) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      const recog = new SpeechRecognition();
      recog.continuous = false;
      recog.interimResults = true;
      recog.lang = 'en-US'; // Can be dynamic for local languages

      recog.onresult = (event) => {
        const current = event.resultIndex;
        const result = event.results[current][0].transcript;
        setTranscript(result);
      };

      recog.onend = () => {
        setIsListening(false);
        if (transcript) {
          onSearch(transcript);
        }
      };

      setRecognition(recog);
    }
  }, [onSearch, transcript]);

  const toggleListen = () => {
    if (isListening) {
      recognition.stop();
    } else {
      setTranscript('');
      recognition.start();
      setIsListening(true);
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto mb-8">
      <div className="relative flex items-center">
        <input
          type="text"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Search jobs (e.g. Electrician in Bangalore)"
          className="input-premium w-full pr-24"
        />
        <div className="absolute right-2 flex items-center gap-2">
          <button
            onClick={toggleListen}
            className={`p-3 rounded-xl transition-all ${
              isListening ? 'bg-red-500 animate-pulse' : 'bg-primary-500 hover:bg-primary-400'
            } text-white`}
          >
            {isListening ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          <button
            onClick={() => onSearch(transcript)}
            className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all"
          >
            <Search size={24} />
          </button>
        </div>
      </div>
      {isListening && (
        <div className="absolute -bottom-8 left-0 right-0 flex justify-center">
          <span className="text-primary-400 text-sm font-medium flex items-center gap-2">
            <Loader2 className="animate-spin" size={14} />
            Listening...
          </span>
        </div>
      )}
    </div>
  );
};

export default VoiceSearch;
