import { router, type Href } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import { Cover, GAMES } from '../../components/games';
import { Grid, Panel, T, TabScreen } from '../../components/ui';
import { tap } from '../../lib/fx';
import { useStore } from '../../lib/store';
import { C } from '../../lib/theme';

export default function Play() {
  const { s } = useStore();
  return (
    <TabScreen>
      <T k="hero">Play</T>
      <T c={C.mute} style={{ marginTop: 6, marginBottom: 22 }}>Test what you know. No real money, and nothing to buy inside a game.</T>
      <Grid gap={16}>
        {GAMES.map((g) => {
          const locked = g.pro && !s.pro, best = s.games[g.id];
          return (
            <Pressable key={g.id} accessibilityRole="button" accessibilityLabel={`${g.name}. ${g.text}${locked ? ' Part of Pro.' : ''}`} onPress={() => { tap(); router.push((locked ? '/pro' : g.to) as Href); }}>
              <View style={{ backgroundColor: g.color }}><Cover id={g.id} /></View>
              <Panel cut={18} style={{ padding: 18 }}>
                <T k="h2">{g.name}</T><T k="small" c={C.mute} style={{ marginTop: 3 }}>{g.text}</T>
                {(locked || best !== undefined) && <T k="small" c={g.color} style={{ marginTop: 6 }}>{locked ? 'Pro' : g.best(best)}</T>}
              </Panel>
            </Pressable>
          );
        })}
      </Grid>
    </TabScreen>
  );
}
