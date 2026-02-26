'use client';

import React, { useState, useRef, useEffect } from 'react';
import { players, type Player, type Position } from '@/lib/mock-data';
import { ChevronDown } from 'lucide-react';

interface PositionSlot {
  id: string;
  label: 'GK' | 'DEF' | 'MID' | 'FWD';
  defaultX: number;
  defaultY: number;
  x: number;
  y: number;
  playerId?: number;
}

interface Formation {
  name: string;
  slots: Omit<PositionSlot, 'x' | 'y' | 'playerId'>[];
}

const formations: Formation[] = [
  {
    name: '4-4-2',
    slots: [
      { id: 'gk1', label: 'GK', defaultX: 50, defaultY: 92 },
      { id: 'def1', label: 'DEF', defaultX: 15, defaultY: 72 },
      { id: 'def2', label: 'DEF', defaultX: 38, defaultY: 72 },
      { id: 'def3', label: 'DEF', defaultX: 62, defaultY: 72 },
      { id: 'def4', label: 'DEF', defaultX: 85, defaultY: 72 },
      { id: 'mid1', label: 'MID', defaultX: 15, defaultY: 47 },
      { id: 'mid2', label: 'MID', defaultX: 38, defaultY: 47 },
      { id: 'mid3', label: 'MID', defaultX: 62, defaultY: 47 },
      { id: 'mid4', label: 'MID', defaultX: 85, defaultY: 47 },
      { id: 'fwd1', label: 'FWD', defaultX: 35, defaultY: 22 },
      { id: 'fwd2', label: 'FWD', defaultX: 65, defaultY: 22 },
    ]
  },
  {
    name: '4-3-3',
    slots: [
      { id: 'gk1', label: 'GK', defaultX: 50, defaultY: 92 },
      { id: 'def1', label: 'DEF', defaultX: 15, defaultY: 72 },
      { id: 'def2', label: 'DEF', defaultX: 38, defaultY: 72 },
      { id: 'def3', label: 'DEF', defaultX: 62, defaultY: 72 },
      { id: 'def4', label: 'DEF', defaultX: 85, defaultY: 72 },
      { id: 'mid1', label: 'MID', defaultX: 25, defaultY: 47 },
      { id: 'mid2', label: 'MID', defaultX: 50, defaultY: 47 },
      { id: 'mid3', label: 'MID', defaultX: 75, defaultY: 47 },
      { id: 'fwd1', label: 'FWD', defaultX: 20, defaultY: 22 },
      { id: 'fwd2', label: 'FWD', defaultX: 50, defaultY: 22 },
      { id: 'fwd3', label: 'FWD', defaultX: 80, defaultY: 22 },
    ]
  },
  {
    name: '3-5-2',
    slots: [
      { id: 'gk1', label: 'GK', defaultX: 50, defaultY: 92 },
      { id: 'def1', label: 'DEF', defaultX: 25, defaultY: 72 },
      { id: 'def2', label: 'DEF', defaultX: 50, defaultY: 72 },
      { id: 'def3', label: 'DEF', defaultX: 75, defaultY: 72 },
      { id: 'mid1', label: 'MID', defaultX: 10, defaultY: 47 },
      { id: 'mid2', label: 'MID', defaultX: 30, defaultY: 47 },
      { id: 'mid3', label: 'MID', defaultX: 50, defaultY: 47 },
      { id: 'mid4', label: 'MID', defaultX: 70, defaultY: 47 },
      { id: 'mid5', label: 'MID', defaultX: 90, defaultY: 47 },
      { id: 'fwd1', label: 'FWD', defaultX: 35, defaultY: 22 },
      { id: 'fwd2', label: 'FWD', defaultX: 65, defaultY: 22 },
    ]
  },
  {
    name: '4-2-3-1',
    slots: [
      { id: 'gk1', label: 'GK', defaultX: 50, defaultY: 92 },
      { id: 'def1', label: 'DEF', defaultX: 15, defaultY: 72 },
      { id: 'def2', label: 'DEF', defaultX: 38, defaultY: 72 },
      { id: 'def3', label: 'DEF', defaultX: 62, defaultY: 72 },
      { id: 'def4', label: 'DEF', defaultX: 85, defaultY: 72 },
      { id: 'mid1', label: 'MID', defaultX: 35, defaultY: 55 },
      { id: 'mid2', label: 'MID', defaultX: 65, defaultY: 55 },
      { id: 'mid3', label: 'MID', defaultX: 20, defaultY: 37 },
      { id: 'mid4', label: 'MID', defaultX: 50, defaultY: 37 },
      { id: 'mid5', label: 'MID', defaultX: 80, defaultY: 37 },
      { id: 'fwd1', label: 'FWD', defaultX: 50, defaultY: 18 },
    ]
  },
  {
    name: '3-4-3',
    slots: [
      { id: 'gk1', label: 'GK', defaultX: 50, defaultY: 92 },
      { id: 'def1', label: 'DEF', defaultX: 25, defaultY: 72 },
      { id: 'def2', label: 'DEF', defaultX: 50, defaultY: 72 },
      { id: 'def3', label: 'DEF', defaultX: 75, defaultY: 72 },
      { id: 'mid1', label: 'MID', defaultX: 15, defaultY: 47 },
      { id: 'mid2', label: 'MID', defaultX: 40, defaultY: 47 },
      { id: 'mid3', label: 'MID', defaultX: 60, defaultY: 47 },
      { id: 'mid4', label: 'MID', defaultX: 85, defaultY: 47 },
      { id: 'fwd1', label: 'FWD', defaultX: 20, defaultY: 22 },
      { id: 'fwd2', label: 'FWD', defaultX: 50, defaultY: 22 },
      { id: 'fwd3', label: 'FWD', defaultX: 80, defaultY: 22 },
    ]
  }
];

// Map position labels to player positions for filtering
const positionMap: Record<string, Position[]> = {
  GK: ['Goalkeeper'],
  DEF: ['Defender'],
  MID: ['Midfielder'],
  FWD: ['Forward']
};

export default function FormationBuilder() {
  const [selectedFormation, setSelectedFormation] = useState(formations[0]);
  const [positionSlots, setPositionSlots] = useState<PositionSlot[]>(() =>
    selectedFormation.slots.map(slot => ({
      ...slot,
      x: slot.defaultX,
      y: slot.defaultY
    }))
  );
  const [showPlayerPicker, setShowPlayerPicker] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [showSlotActions, setShowSlotActions] = useState(false);
  const [dragSlotId, setDragSlotId] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showFormationDropdown, setShowFormationDropdown] = useState(false);
  
  const pitchRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const handleFormationChange = (formation: Formation) => {
    setSelectedFormation(formation);
    setPositionSlots(formation.slots.map(slot => ({
      ...slot,
      x: slot.defaultX,
      y: slot.defaultY
    })));
    setShowFormationDropdown(false);
  };

  const getAvailablePlayers = (positionLabel: string) => {
    const compatiblePositions = positionMap[positionLabel] || [];
    const assignedPlayerIds = positionSlots
      .filter(slot => slot.playerId)
      .map(slot => slot.playerId);
    
    return players.filter(player => 
      player.status === 'fit' && 
      compatiblePositions.includes(player.position) &&
      !assignedPlayerIds.includes(player.id)
    );
  };

  const handleSlotClick = (slot: PositionSlot) => {
    if (!isEditMode) return; // Only allow player picker/swap in edit mode
    
    if (slot.playerId) {
      setSelectedSlotId(slot.id);
      setShowSlotActions(true);
    } else {
      setSelectedSlotId(slot.id);
      setShowPlayerPicker(true);
    }
  };

  const assignPlayer = (playerId: number) => {
    if (selectedSlotId) {
      setPositionSlots(prev => prev.map(slot =>
        slot.id === selectedSlotId ? { ...slot, playerId } : slot
      ));
    }
    setShowPlayerPicker(false);
    setSelectedSlotId(null);
  };

  const removePlayer = () => {
    if (selectedSlotId) {
      setPositionSlots(prev => prev.map(slot =>
        slot.id === selectedSlotId ? { ...slot, playerId: undefined } : slot
      ));
    }
    setShowSlotActions(false);
    setSelectedSlotId(null);
  };

  const clearAll = () => {
    setPositionSlots(prev => prev.map(slot => ({ ...slot, playerId: undefined })));
  };

  const autoFill = () => {
    const availableByPosition = {
      GK: players.filter(p => p.status === 'fit' && p.position === 'Goalkeeper'),
      DEF: players.filter(p => p.status === 'fit' && p.position === 'Defender'),
      MID: players.filter(p => p.status === 'fit' && p.position === 'Midfielder'),
      FWD: players.filter(p => p.status === 'fit' && p.position === 'Forward')
    };

    setPositionSlots(prev => {
      const newSlots = [...prev];
      const assignedIds = new Set<number>();

      // First pass: assign exact position matches to empty slots
      newSlots.forEach(slot => {
        if (!slot.playerId && availableByPosition[slot.label].length > 0) {
          const availablePlayers = availableByPosition[slot.label].filter(p => !assignedIds.has(p.id));
          if (availablePlayers.length > 0) {
            slot.playerId = availablePlayers[0].id;
            assignedIds.add(availablePlayers[0].id);
          }
        }
      });

      return newSlots;
    });
  };

  const handleDragStart = (slotId: string, event: React.MouseEvent | React.TouchEvent) => {
    event.preventDefault();
    setDragSlotId(slotId);
    dragging.current = true;
  };

  const handleDragMove = (event: MouseEvent | TouchEvent) => {
    if (!dragging.current || !dragSlotId || !pitchRef.current) return;

    const rect = pitchRef.current.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;
    
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));

    setPositionSlots(prev => prev.map(slot =>
      slot.id === dragSlotId ? { ...slot, x, y } : slot
    ));
  };

  const handleDragEnd = () => {
    dragging.current = false;
    setDragSlotId(null);
  };

  // Add event listeners for drag
  useEffect(() => {
    if (dragging.current) {
      const handleMouseMove = (e: MouseEvent) => handleDragMove(e);
      const handleTouchMove = (e: TouchEvent) => handleDragMove(e);
      const handleMouseUp = () => handleDragEnd();
      const handleTouchEnd = () => handleDragEnd();

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchend', handleTouchEnd);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [dragging.current, dragSlotId]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showFormationDropdown) {
        const target = event.target as HTMLElement;
        if (!target.closest('.formation-dropdown')) {
          setShowFormationDropdown(false);
        }
      }
    };

    if (showFormationDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showFormationDropdown]);

  const getPlayer = (playerId: number) => players.find(p => p.id === playerId);

  return (
    <div className="px-4 pb-6">
      {/* Edit Lineup Toggle */}
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-900">Formation</h2>
        <button
          onClick={() => setIsEditMode(!isEditMode)}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            isEditMode
              ? 'bg-emerald-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {isEditMode ? '✓ Done' : '✏️ Edit Lineup'}
        </button>
      </div>

      {/* Formation Selector - Only visible in edit mode */}
      {isEditMode && (
        <div className="mb-6">
          <div className="relative formation-dropdown">
            <button
              onClick={() => setShowFormationDropdown(!showFormationDropdown)}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-left flex items-center justify-between hover:border-emerald-300 focus:border-emerald-500 focus:outline-none transition-colors"
            >
              <span className="font-medium text-gray-900">{selectedFormation.name}</span>
              <ChevronDown 
                className={`w-5 h-5 text-gray-400 transition-transform ${
                  showFormationDropdown ? 'rotate-180' : ''
                }`} 
              />
            </button>
            
            {showFormationDropdown && (
              <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                {formations.map(formation => (
                  <button
                    key={formation.name}
                    onClick={() => handleFormationChange(formation)}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                      selectedFormation.name === formation.name
                        ? 'bg-emerald-50 text-emerald-700 font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {formation.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Soccer Pitch */}
      <div className="mb-6">
        <div 
          ref={pitchRef}
          className={`relative w-full mx-auto bg-gradient-to-b from-green-400 via-green-500 to-green-600 rounded-2xl overflow-hidden ${
            isEditMode ? 'ring-2 ring-emerald-300 ring-offset-2' : ''
          }`}
          style={{ width: '380px', height: '500px' }}
        >
          {/* Pitch Markings */}
          <div className="absolute inset-0">
            {/* Center Circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-white/60 rounded-full" />
            {/* Center Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/60" />
            {/* Top Penalty Box */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-16 border-2 border-white/60" />
            {/* Bottom Penalty Box */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-16 border-2 border-white/60" />
            {/* Goal Areas */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-8 border-2 border-white/60" />
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-8 border-2 border-white/60" />
          </div>

          {/* Position Slots */}
          {positionSlots.map(slot => {
            const player = slot.playerId ? getPlayer(slot.playerId) : null;
            return (
              <div
                key={slot.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{
                  left: `${slot.x}%`,
                  top: `${slot.y}%`
                }}
                onClick={() => handleSlotClick(slot)}
                onMouseDown={(e) => player && handleDragStart(slot.id, e)}
                onTouchStart={(e) => player && handleDragStart(slot.id, e)}
              >
                {player ? (
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center font-bold text-gray-800 text-sm">
                      {player.number}
                    </div>
                    <div className="text-xs text-white font-medium mt-1 max-w-16 text-center truncate">
                      {player.name.split(' ')[0]}
                    </div>
                  </div>
                ) : (
                  <div className="w-12 h-12 border-2 border-dashed border-white/50 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white/70 font-medium">{slot.label}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons - Only visible in edit mode */}
      {isEditMode && (
        <div className="flex gap-2 mb-6">
          <button
            onClick={autoFill}
            className="flex-1 py-3 bg-emerald-500 text-white rounded-xl font-medium"
          >
            Auto-fill
          </button>
          <button
            onClick={clearAll}
            className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Substitutes */}
      {(() => {
        const assignedIds = new Set(positionSlots.filter(s => s.playerId).map(s => s.playerId));
        const subs = players.filter(p => !assignedIds.has(p.id));
        if (subs.length === 0) return null;
        return (
          <div className="mb-4">
            <h3 className="text-[10px] font-bold text-gray-400 mb-1.5 px-1">SUBSTITUTES ({subs.length})</h3>
            <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
              {subs.map(player => {
                const statusDot = player.status === 'fit' ? 'bg-emerald-400' : player.status === 'injured' ? 'bg-red-400' : 'bg-amber-400';
                return (
                  <div key={player.id} className="flex items-center gap-3 px-4 py-2.5">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center relative">
                      <span className="text-[10px] font-bold text-gray-600">{player.number}</span>
                      <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 ${statusDot} rounded-full border-2 border-white`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 truncate">{player.name}</p>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                      {player.position}
                    </span>
                    {player.status !== 'fit' && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        player.status === 'injured' ? 'text-red-500 bg-red-50' : 'text-amber-600 bg-amber-50'
                      }`}>
                        {player.status.toUpperCase()}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* Player Picker Modal */}
      {showPlayerPicker && selectedSlotId && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setShowPlayerPicker(false)}>
          <div className="w-full bg-white rounded-t-2xl p-4 max-h-96 overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-4">Select Player</h3>
            <div className="space-y-2">
              {getAvailablePlayers(positionSlots.find(s => s.id === selectedSlotId)?.label || '').map(player => (
                <button
                  key={player.id}
                  onClick={() => assignPlayer(player.id)}
                  className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-600">{player.number}</span>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-900">{player.name}</p>
                    <p className="text-sm text-gray-500">{player.position}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Slot Actions Modal */}
      {showSlotActions && selectedSlotId && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setShowSlotActions(false)}>
          <div className="w-full bg-white rounded-t-2xl p-4" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowSlotActions(false);
                  setShowPlayerPicker(true);
                }}
                className="w-full py-3 bg-emerald-500 text-white rounded-xl font-medium"
              >
                Swap Player
              </button>
              <button
                onClick={removePlayer}
                className="w-full py-3 bg-red-500 text-white rounded-xl font-medium"
              >
                Remove Player
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}