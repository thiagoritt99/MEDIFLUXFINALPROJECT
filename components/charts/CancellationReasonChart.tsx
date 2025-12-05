import React, { useState, useRef } from 'react';
import WordCloud from 'react-wordcloud';
import { Appointment } from '@prisma/client';

// Define the props interface
interface CancellationReasonWordCloudProps {
  appointments: Appointment[];
}

// Helper function to aggregate words and their counts
const aggregateWords = (appointments: Appointment[]) => {
  const wordCounts: Record<string, number> = {};
  const sentences: string[] = [];

  appointments.forEach(appointment => {
    if (appointment.cancellationReason) {
      const words = appointment.cancellationReason.toLowerCase().split(/\s+/);
      sentences.push(appointment.cancellationReason.toLowerCase());
      words.forEach(word => {
        if (word) {
          wordCounts[word] = (wordCounts[word] || 0) + 1;
        }
      });
    }
  });

  return { words: Object.entries(wordCounts).map(([text, value]) => ({ text, value })), sentences };
};

// Define the component
const CancellationReasonWordCloud: React.FC<CancellationReasonWordCloudProps> = ({ appointments }) => {
  const { words, sentences } = aggregateWords(appointments);
  const [tooltip, setTooltip] = useState<{ text: string; position: { top: number; left: number }; sentences: string[] } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Click handler to show tooltip
  const handleClick = (e: React.MouseEvent, word: string) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Find sentences containing the word
      const wordSentences = sentences.filter(sentence => sentence.includes(word));
      const contextSentences = wordSentences.slice(0, 5); // Display up to 5 sentences

      setTooltip({
        text: word,
        position: {
          top: y + 10,
          left: x + 10,
        },
        sentences: contextSentences,
      });
    }
  };

  return (
    <div className='m-2 mt-5 flex-col' ref={containerRef} style={{ position: 'relative' }}>
      <div style={{ width: '100%', height: '500px', border: '1px solid #ddd', borderRadius: '10px', overflow: 'hidden' }}>
        <WordCloud
          words={words}
          options={{
            rotations: 2, // Number of different rotations for words
            rotationAngles: [0, 45], // Angles for rotation
            fontFamily: 'Arial', // Font family for the text
            fontSizes: [10, 100], // Range for font sizes
            scale: 'sqrt', // Scale type for word sizes
            padding: 2, // Padding between words
            colors: ['#ff6347', '#4682b4', '#32cd32', '#ffd700', '#adff2f'], // Colors for words
          }}
        />
      </div>
      {tooltip && (
        <div
          style={{
            position: 'absolute',
            top: tooltip.position.top,
            left: tooltip.position.left,
            backgroundColor: '#333', // Background color for the tooltip
            color: '#fff', // Text color
            border: '1px solid #ddd',
            padding: '10px',
            borderRadius: '5px',
            boxShadow: '0px 0px 10px rgba(0,0,0,0.2)',
            zIndex: 1000,
            maxWidth: '300px', // Limit tooltip width
            overflow: 'auto', // Enable scrolling if content overflows
          }}
        >
          <strong>{tooltip.text}</strong>
          <div style={{ marginTop: '5px' }}>
            {tooltip.sentences.map((sentence, index) => (
              <p key={index} style={{ margin: '0', fontSize: '12px' }}>
                {sentence}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CancellationReasonWordCloud;
