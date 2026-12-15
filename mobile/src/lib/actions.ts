// Shared navigation helpers.
import { router } from 'expo-router';
import { Linking } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { canQuickAdd, defaultSelections } from './logic';
import type { Item, Selections } from './types';
import { colors } from './theme';

export function openItem(item: Item) {
  router.push({ pathname: '/item/[id]', params: { id: item.id } });
}

/** "+ Add": straight into the cart when nothing must be chosen, else the dish sheet. */
export function quickAdd(item: Item, add: (itemId: string, q: number, s: Selections, n: string) => void) {
  const selections = defaultSelections(item.modifierGroups);
  if (!canQuickAdd(item)) return openItem(item);
  add(item.id, 1, selections, '');
}

export function call(e164: string) {
  Linking.openURL(`tel:${e164}`).catch(() => undefined);
}

export function openWeb(url: string) {
  WebBrowser.openBrowserAsync(url, { controlsColor: colors.red, toolbarColor: colors.bg, enableBarCollapsing: true }).catch(() => Linking.openURL(url).catch(() => undefined));
}
