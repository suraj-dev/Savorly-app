import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';

// Public types
export type ThemePreference = 'light' | 'dark' | 'system';

// Storage key for persisting the user's choice
const STORAGE_KEY = 'savorly.themePreference';

async function loadPreference(): Promise<ThemePreference> {
  const v = await AsyncStorage.getItem(STORAGE_KEY);
  if (v === 'light' || v === 'dark' || v === 'system') return v;
  return 'system';
}

async function savePreference(pref: ThemePreference) {
  await AsyncStorage.setItem(STORAGE_KEY, pref);
}

// --------------------
// Context setup
// --------------------
interface ThemeContextValue {
  /** What the app should actually render: 'light' | 'dark' */
  colorScheme: 'light' | 'dark';
  /** What the user chose: 'light' | 'dark' | 'system' */
  preference: ThemePreference;
  /** Update + persist the preference */
  setPreference: (pref: ThemePreference) => void;
  /** Convenience boolean */
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * ThemeProvider
 * Wrap your app with this provider (e.g., in app/_layout.tsx) to enable themed rendering
 * and give access to preference setters anywhere in the tree.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>('system');
  const [systemScheme, setSystemScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme()
  );

  // Load saved preference on mount & subscribe to OS theme changes
  useEffect(() => {
    let mounted = true;
    loadPreference().then((pref) => {
      if (mounted) setPreferenceState(pref);
    });
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemScheme(colorScheme);
    });
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  // Compute effective color scheme from preference + system
  const colorScheme: 'light' | 'dark' =
    preference === 'light' || preference === 'dark'
      ? preference
      : systemScheme === 'dark'
      ? 'dark'
      : 'light';

  const isDark = colorScheme === 'dark';

  const setPreference = (pref: ThemePreference) => {
    setPreferenceState(pref);
    savePreference(pref).catch(() => {});
  };

  return (
    <ThemeContext.Provider value={{ colorScheme, preference, setPreference, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * useThemePreference
 * Consume the full theme API (preference, setter, effective color scheme, isDark)
 * Throws if used outside of ThemeProvider to surface integration mistakes early.
 */
export function useThemePreference() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemePreference must be used within <ThemeProvider>');
  return ctx;
}

/**
 * useColorScheme
 * Compatibility helper: returns 'light' | 'dark' | null.
 * If the provider isn't mounted yet, it falls back to the OS color scheme
 * (matching the original Expo hook signature used elsewhere in the template).
 */
export function useColorScheme(): 'light' | 'dark' | null {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx.colorScheme;
  // Fallback when provider is not mounted
  return Appearance.getColorScheme() ?? 'light';
}