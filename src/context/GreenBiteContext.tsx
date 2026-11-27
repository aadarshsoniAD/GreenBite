import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_INGREDIENTS,
  IngredientItem,
} from '../data/ingredients';
import {
  INITIAL_TODAY_LOG,
  INITIAL_YESTERDAY_LOG,
  LoggedMealItem,
  MealSlotLog,
  MealSlotName,
} from '../data/nutritionLog';
import {
  ActivityFactor,
  ProteinPerKg,
  SetupGoalKey,
  SetupRegionKey,
} from '../data/plans';
import { calculateDailyTargets, DailyTargets } from '../utils/nutritionCalc';

export interface UserProfile {
  name: string;
  email: string;
  weight: number;
  goal: SetupGoalKey;
  act: ActivityFactor;
  protPerKg: ProteinPerKg;
  region: SetupRegionKey;
}

interface PersistedState {
  profile: UserProfile;
  targets: DailyTargets;
  ingredients: IngredientItem[];
  todayLog: MealSlotLog[];
}

const STORAGE_KEY = 'greenbite_app_state_v1';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Rohan Kulkarni',
  email: 'rohan@greenbite.in',
  weight: 70,
  goal: 'muscle',
  act: 1.45,
  protPerKg: 1.3,
  region: 'north',
};

// Matches Daily Nutrition Log default targets (96g / 2150 kcal / 245g / 62g) until user saves a custom Goal Setup
const DEFAULT_TARGETS: DailyTargets = {
  protein: 96,
  kcal: 2150,
  carbs: 245,
  fats: 62,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}) },
        targets: { ...DEFAULT_TARGETS, ...(parsed.targets ?? {}) },
        ingredients:
          Array.isArray(parsed.ingredients) && parsed.ingredients.length > 0
            ? parsed.ingredients
            : INITIAL_INGREDIENTS,
        todayLog:
          Array.isArray(parsed.todayLog) && parsed.todayLog.length === 4
            ? parsed.todayLog
            : INITIAL_TODAY_LOG,
      };
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return {
    profile: DEFAULT_PROFILE,
    targets: DEFAULT_TARGETS,
    ingredients: INITIAL_INGREDIENTS,
    todayLog: INITIAL_TODAY_LOG,
  };
}

interface GreenBiteContextValue {
  profile: UserProfile;
  targets: DailyTargets;
  ingredients: IngredientItem[];
  todayLog: MealSlotLog[];
  yesterdayLog: MealSlotLog[];
  inKitchenCount: number;
  userInitials: string;
  userFirstName: string;
  updateProfile: (patch: Partial<UserProfile>, recalculateTargets?: boolean) => void;
  toggleIngredientPantry: (id: string) => void;
  addMealItemsToToday: (slot: MealSlotName, items: Omit<LoggedMealItem, 'id'>[]) => void;
  removeMealItemFromToday: (slot: MealSlotName, itemId: string) => void;
}

const GreenBiteContext = createContext<GreenBiteContextValue | undefined>(undefined);

export const GreenBiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadInitialState(), []);
  const [profile, setProfile] = useState<UserProfile>(initial.profile);
  const [targets, setTargets] = useState<DailyTargets>(initial.targets);
  const [ingredients, setIngredients] = useState<IngredientItem[]>(initial.ingredients);
  const [todayLog, setTodayLog] = useState<MealSlotLog[]>(initial.todayLog);

  useEffect(() => {
    try {
      const payload: PersistedState = { profile, targets, ingredients, todayLog };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile, targets, ingredients, todayLog]);

  const updateProfile = (patch: Partial<UserProfile>, recalculateTargets = true) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      if (recalculateTargets) {
        setTargets(calculateDailyTargets(next.weight, next.goal, next.act, next.protPerKg));
      }
      return next;
    });
  };

  const toggleIngredientPantry = (id: string) => {
    setIngredients((prev) =>
      prev.map((item) => (item.id === id ? { ...item, pantry: !item.pantry } : item))
    );
  };

  const addMealItemsToToday = (slot: MealSlotName, items: Omit<LoggedMealItem, 'id'>[]) => {
    const stamped: LoggedMealItem[] = items.map((item, idx) => ({
      ...item,
      id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    }));
    setTodayLog((prev) =>
      prev.map((section) =>
        section.slot === slot
          ? { ...section, items: [...section.items, ...stamped] }
          : section
      )
    );
  };

  const removeMealItemFromToday = (slot: MealSlotName, itemId: string) => {
    setTodayLog((prev) =>
      prev.map((section) =>
        section.slot === slot
          ? { ...section, items: section.items.filter((i) => i.id !== itemId) }
          : section
      )
    );
  };

  const inKitchenCount = useMemo(
    () => ingredients.filter((i) => i.pantry).length,
    [ingredients]
  );

  const userInitials = useMemo(() => {
    const parts = profile.name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'GB';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [profile.name]);

  const userFirstName = useMemo(() => {
    const first = profile.name.trim().split(/\s+/)[0];
    return first || 'Rohan';
  }, [profile.name]);

  const value: GreenBiteContextValue = {
    profile,
    targets,
    ingredients,
    todayLog,
    yesterdayLog: INITIAL_YESTERDAY_LOG,
    inKitchenCount,
    userInitials,
    userFirstName,
    updateProfile,
    toggleIngredientPantry,
    addMealItemsToToday,
    removeMealItemFromToday,
  };

  return <GreenBiteContext.Provider value={value}>{children}</GreenBiteContext.Provider>;
};

export function useGreenBite(): GreenBiteContextValue {
  const ctx = useContext(GreenBiteContext);
  if (!ctx) {
    throw new Error('useGreenBite must be used within GreenBiteProvider');
  }
  return ctx;
}
