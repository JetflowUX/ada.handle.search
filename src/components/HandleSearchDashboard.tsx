import React, { useState, useEffect } from 'react';
import { SearchInput } from './SearchInput';
import { ProfileCard } from './ProfileCard';
import { EmptyState } from './EmptyState';
import { motion, AnimatePresence } from 'framer-motion';
import { generateRandomProfile, ProfileData } from '../utils/randomizer';

export function HandleSearchDashboard() {
  const [cards, setCards] = useState<ProfileData[]>([]);

  // Keep track if we have ever searched to show empty state initially
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const handleParam = params.get('handle');
    if (handleParam) {
      handleSearch(handleParam);
    }
  }, []);

  const handleSearch = (term: string) => {
    setHasSearched(true);
    const newCard = generateRandomProfile(term);
    // Add new card to the beginning of the list
    setCards(prevCards => [newCard, ...prevCards]);
  };

  const clearResults = () => {
    setCards([]);
    setHasSearched(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 md:py-20">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-6 tracking-tight">
          ADA Handle
          <span className="block text-2xl md:text-3xl font-light text-neon-cyan mt-2 tracking-widest uppercase opacity-80">
            Visualizer
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Explore the Cardano ecosystem through personalized handles. Enter a
          handle to reveal its associated address and metadata.
        </p>
      </div>

      {/* Search Section */}
      <SearchInput onSearch={handleSearch} isLoading={false} />

      {/* Results Section */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {!hasSearched && cards.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyState />
            </motion.div>
          )}

          {cards.map((card, index) => (
            <motion.div
              key={`${card.handle}-${index}`}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <ProfileCard data={card} />
            </motion.div>
          ))}
        </AnimatePresence>

        {cards.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 text-center"
          >
            <button
              onClick={clearResults}
              className="text-slate-500 hover:text-white text-sm transition-colors"
            >
              Clear Results
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}